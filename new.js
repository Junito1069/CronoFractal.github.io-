// --- 1. DATOS SIMULADOS (Mock Data) ---
const patternsData = [
    {
        id: 1,
        name: "PICO DE ACCESO: REDES SOCIALES",
        description: "PUNTO DE RUPTURA: **MARTES Y JUEVES** NOCHE (21:00-22:30). Duración: **+47%** vs Promedio. ALTA FUGA DE ATENCIÓN.",
        apps: ["Instagram", "TikTok", "X"],
        metrics: { avg_duration_min: 45, frequency: "ALTA PRIORIDAD" },
        chart_data: [80, 50, 95, 40, 75], 
        micro_suggestion: { text: "APLICAR TEMPORIZADOR: Bloqueo Suave de Apps Sociales @ 21:00.", action_type: "Bloqueo Suave" }
    },
    {
        id: 2,
        name: "CAÍDA DE PRODUCTIVIDAD: DOMINGO",
        description: "El uso de Apps de 'Productividad' cae **-60%** los **DOMINGOS**. El ocio aumenta un 30% generando inercia.",
        apps: ["Netflix", "Juegos"],
        metrics: { avg_duration_min: 90, frequency: "CONSTANTE" },
        chart_data: [30, 90, 70, 80, 20],
        micro_suggestion: { text: "ACCIÓN PROGRAMADA: Recordatorio 'Planificación Lunes' @ 18:00.", action_type: "Recordatorio Programado" }
    },
    {
        id: 3,
        name: "BUCLE DE FRAGMENTACIÓN DE EMAIL",
        description: "TASA DE REVISIÓN: **12 VECES/HORA** (8:00-9:00). Interrupción de enfoque en la tarea de inicio.",
        apps: ["Gmail", "Outlook"],
        metrics: { avg_duration_min: 20, frequency: "ALTA PRIORIDAD" },
        chart_data: [90, 95, 80, 60, 40],
        micro_suggestion: { text: "ACCIÓN: Posponer Notificaciones de Email hasta las 10:30 AM.", action_type: "Posponer Notificaciones" }
    }
];

// --- 2. FUNCIONES DE INTERACCIÓN CREATIVA ---

/**
 * Muestra el Snackbar (Notificación flotante) en lugar de un alert.
 * @param {string} message - El mensaje a mostrar.
 */
function showSnackbar(message) {
    const snackbar = document.getElementById("snackbar");
    snackbar.textContent = message;
    snackbar.className = "snackbar show";

    // Ocultar el snackbar después de 3 segundos
    setTimeout(function(){ 
        snackbar.className = snackbar.className.replace("show", ""); 
    }, 3000);
}

/**
 * Genera el HTML de la simulación del gráfico de barras.
 * @param {Array<number>} data - Array de porcentajes para la altura de las barras.
 * @returns {string} HTML de las barras.
 */
function generateChartHTML(data) {
    let bars = '';
    data.forEach(height => {
        bars += `<div class="bar" style="height: ${height}%;"></div>`;
    });
    return `<div class="bar-chart-sim">${bars}</div>`;
}

/**
 * Renderiza todos los patrones detectados como tarjetas HTML.
 */
function renderPatterns() {
    const listContainer = document.getElementById('patterns-list');
    
    const htmlContent = patternsData.map(pattern => `
        <article class="pattern-card pattern-${pattern.id}" data-pattern-id="${pattern.id}">
            
            <div class="pattern-card-content">
                <div class="pattern-header">
                    <h3>${pattern.name}</h3>
                    <span class="frequency">${pattern.metrics.frequency}</span>
                </div>
                <p class="description">${pattern.description}</p>
                
                <div class="suggestion-box">
                    <p>${pattern.micro_suggestion.text}</p>
                    <button class="action-btn" data-action="${pattern.micro_suggestion.action_type}">
                        <span class="material-icons" style="font-size: 16px;">arrow_forward</span> APLICAR ACCIÓN
                    </button>
                </div>

                <div class="metrics">
                    MÉTRICAS CLAVE: ${pattern.metrics.avg_duration_min} MIN | APPS: ${pattern.apps.join(', ')}
                </div>
            </div>

            <div class="visualization-area">
                ${generateChartHTML(pattern.chart_data)}
            </div>
            
        </article>
    `).join('');

    listContainer.innerHTML = htmlContent;
}

/**
 * Maneja las interacciones del usuario (simulación).
 */
function handleActions() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');

        if (btn && !btn.classList.contains('active-status')) {
            const actionType = btn.getAttribute('data-action');
            const card = btn.closest('.pattern-card');

            // 1. Mostrar la notificación creativa (Snackbar)
            showSnackbar(`✅ ORDEN DE SISTEMA ENVIADA: '${actionType}' activada para el patrón ${card.dataset.patternId}.`);
            
            // 2. Cambiar el estado del botón y la tarjeta
            btn.textContent = 'MICRO-ACCIÓN ACTIVA';
            btn.disabled = true;
            btn.classList.add('active-status');
            card.classList.add('active'); // Añadir clase para la animación visual en la tarjeta
        }
    });
}

// --- 3. INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    renderPatterns();
    handleActions();
});