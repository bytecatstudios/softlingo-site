// 1. BANCO DE DATOS (Niveles 1 al 5)
const niveles = [
    {
        id: 1,
        nombre: "Fundamentos de Arquitectura",
        preguntas: [
            { q: "¿Qué significa MVC?", opciones: ["Modelo Vista Controlador", "Modelo Valor Código", "Mucha Vista Clara"], correcta: 0 },
            { q: "¿Qué es la Escalabilidad?", opciones: ["Subir de nivel", "Capacidad de crecer", "Velocidad de CPU"], correcta: 1 },
            { q: "¿Un Stakeholder es?", opciones: ["Un interesado del proyecto", "Un cable de red", "Un teclado"], correcta: 0 },
            { q: "¿Patrón que separa capas?", opciones: ["Arquitectura de Capas", "Binario", "RAM"], correcta: 0 },
            { q: "¿Mide la protección de datos?", opciones: ["Seguridad", "Color", "Costo"], correcta: 0 }
        ]
    },
    {
        id: 2,
        nombre: "Atributos de Calidad",
        preguntas: [
            { q: "¿Qué mide la Disponibilidad?", opciones: ["Tiempo activo del sistema", "Espacio en disco", "Color del logo"], correcta: 0 },
            { q: "¿Qué es la Interoperabilidad?", opciones: ["Sistemas que se comunican", "Pintar la interfaz", "Comprar hardware"], correcta: 0 },
            { q: "¿Qué mide el Rendimiento?", opciones: ["Tiempo de respuesta", "Precio del software", "Horas de sueño"], correcta: 0 },
            { q: "¿Qué es la Modificabilidad?", opciones: ["Facilidad de hacer cambios", "Cambiar de monitor", "Vender el código"], correcta: 0 },
            { q: "¿Mide la facilidad de uso?", opciones: ["Usabilidad", "Densidad", "Peso"], correcta: 0 }
        ]
    },
    {
        id: 3,
        nombre: "Patrones de Diseño",
        preguntas: [
            { q: "¿Qué hace el patrón Singleton?", opciones: ["Crea una única instancia", "Crea muchas copias", "Borra archivos"], correcta: 0 },
            { q: "¿Patrón para observar cambios?", opciones: ["Observer", "Mirador", "Cámara"], correcta: 0 },
            { q: "¿Qué hace el patrón Factory?", opciones: ["Crea objetos sin especificar clase", "Limpia la base de datos", "Cierra el programa"], correcta: 0 },
            { q: "¿Patrón que actúa como interfaz?", opciones: ["Facade (Fachada)", "Ventana", "Puerta"], correcta: 0 },
            { q: "¿Patrón para algoritmos variables?", opciones: ["Strategy", "Plan", "Mapa"], correcta: 0 }
        ]
    },
    {
        id: 4,
        nombre: "Arquitecturas Modernas",
        preguntas: [
            { q: "¿Qué son los Microservicios?", opciones: ["Servicios pequeños autónomos", "Chips diminutos", "Programas lentos"], correcta: 0 },
            { q: "¿Qué es una API?", opciones: ["Interfaz de programación", "Un tipo de monitor", "Un cable"], correcta: 0 },
            { q: "¿Qué es el Cloud Computing?", opciones: ["Computación en la nube", "Clima digital", "Dibujar nubes"], correcta: 0 },
            { q: "¿Qué es Docker?", opciones: ["Contenedores de software", "Un tipo de barco", "Un lenguaje de marcado"], correcta: 0 },
            { q: "¿Qué es Serverless?", opciones: ["Ejecución sin gestionar servidor", "Computadora sin monitor", "Sin internet"], correcta: 0 }
        ]
    },
    {
        id: 5,
        nombre: "Seguridad y Despliegue",
        preguntas: [
            { q: "¿Qué es la Autenticación?", opciones: ["Verificar identidad", "Dar permiso", "Escribir código"], correcta: 0 },
            { q: "¿Qué es el Cifrado?", opciones: ["Proteger datos con código", "Sumar números", "Borrar carpetas"], correcta: 0 },
            { q: "¿Qué es un Firewall?", opciones: ["Muro de fuego digital", "Ventilador de PC", "Antivirus de disco"], correcta: 0 },
            { q: "¿Qué es CI/CD?", opciones: ["Integración y Entrega Continua", "Disco compacto", "Código Interno"], correcta: 0 },
            { q: "¿Qué es un Token?", opciones: ["Clave de acceso temporal", "Una moneda física", "Un error"], correcta: 0 }
        ]
    }
];

// 2. VARIABLES DE ESTADO
let nIdx = 0; // Índice de Nivel
let pIdx = 0; // Índice de Pregunta
let vidas = 5;
let monedas = 0;
let aciertosTotales = 0;

// 3. FUNCIONES PRINCIPALES
function cargarPregunta() {
    const nivelActual = niveles[nIdx];
    const preguntaActual = nivelActual.preguntas[pIdx];
    
    document.getElementById("question-text").innerText = preguntaActual.q;
    const btnContainer = document.getElementById("options");
    btnContainer.innerHTML = "";

    preguntaActual.opciones.forEach((opt, i) => {
        const b = document.createElement("button");
        b.innerText = opt;
        b.className = "option-btn";
        b.onclick = () => validarRespuesta(i);
        btnContainer.appendChild(b);
    });
}

function validarRespuesta(indiceSeleccionado) {
    const pregunta = niveles[nIdx].preguntas[pIdx];
    const botones = document.querySelectorAll(".option-btn");
    
    if(indiceSeleccionado === pregunta.correcta) {
        botones[indiceSeleccionado].classList.add("correct");
        monedas += 10;
        aciertosTotales++;
    } else {
        botones[indiceSeleccionado].classList.add("incorrect");
        vidas--;
    }

    // Bloquear botones tras responder
    Array.from(botones).forEach(b => b.disabled = true);

    // Lógica para avanzar
    setTimeout(() => {
        pIdx++;
        
        // ¿Quedan más preguntas en este nivel?
        if(pIdx < 5) {
            cargarPregunta();
        } else {
            // ¿Hay más niveles disponibles?
            if(nIdx < niveles.length - 1) {
                alert("¡Nivel " + niveles[nIdx].nombre + " completado! Pasando al siguiente...");
                nIdx++; // Siguiente nivel
                pIdx = 0; // Reiniciar contador de preguntas
                cargarPregunta();
            } else {
                // Fin del juego (Todos los niveles ganados)
                mostrarResultadosFinales();
            }
        }
        actualizarTablero();
    }, 1200);
}

function actualizarTablero() {
    document.getElementById("lives").innerText = "❤️ " + vidas;
    document.getElementById("coins").innerText = "💰 " + monedas;
    // La barra de progreso se basa en la pregunta actual (0 a 5)
    document.getElementById("progress").style.width = (pIdx / 5) * 100 + "%";

    if(vidas <= 0) {
        alert("Te has quedado sin vidas. ¡Vuelve a intentarlo!");
        location.reload(); 
    }
}

function mostrarResultadosFinales() {
    const modal = document.getElementById("results-modal");
    if(modal) {
        modal.style.display = "block";
        document.getElementById("res-accuracy").innerText = Math.round((aciertosTotales / (niveles.length * 5)) * 100);
        document.getElementById("res-coins").innerText = monedas;
    }
}

// 4. FUNCIONES DE LA TIENDA
function abrirTienda() { document.getElementById("tienda-modal").style.display = "block"; }
function cerrarTienda() { document.getElementById("tienda-modal").style.display = "none"; }

function comprarVida() {
    if(monedas >= 50) {
        monedas -= 50;
        vidas++;
        actualizarTablero();
        alert("¡Vida recuperada!");
        cerrarTienda();
    } else {
        alert("No tienes suficientes monedas (necesitas 50💰)");
    }
}

// Iniciar al cargar
window.onload = cargarPregunta;