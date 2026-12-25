let currentTab = 'academico';
let cronogramas = {
    academico: [],
    civico: [],
    vicerrectorado: []
};

const mockData = {
    academico: [
        { Actividad: 'Inicio del año lectivo (ejemplo)', Fecha: '2026-09-01', Responsable: 'Equipo directivo', Observaciones: 'Dato ficticio de demostración' },
        { Actividad: 'Evaluación diagnóstica (ejemplo)', Fecha: '2026-09-07', Responsable: 'Docentes', Observaciones: 'Primera semana de clases' },
        { Actividad: 'Reunión con familias (ejemplo)', Fecha: '2026-09-18', Responsable: 'Tutores de curso', Observaciones: 'Horario por confirmar' }
    ],
    civico: [
        { Evento: 'Acto cívico de bienvenida (ejemplo)', Fecha: '2026-09-07', Curso: 'Octavo año (muestra)', Responsable: 'Área de Estudios Sociales' },
        { Evento: 'Izada de la bandera (ejemplo)', Fecha: '2026-10-12', Curso: 'Noveno año (muestra)', Responsable: 'Área de Lengua y Literatura' },
        { Evento: 'Conmemoración institucional (ejemplo)', Fecha: '2026-11-03', Curso: 'Décimo año (muestra)', Responsable: 'Consejo estudiantil' }
    ],
    vicerrectorado: [
        { Documento: 'Planificación semanal (ejemplo)', Periodo: 'Semana 1 (muestra)', Estado: 'Disponible para consulta', Observaciones: 'Contenido ficticio' },
        { Documento: 'Calendario de evaluaciones (ejemplo)', Periodo: 'Quimestre 1 (muestra)', Estado: 'En revisión', Observaciones: 'Contenido ficticio' },
        { Documento: 'Guía para docentes (ejemplo)', Periodo: 'Año lectivo (muestra)', Estado: 'Disponible para consulta', Observaciones: 'Contenido ficticio' }
    ]
};

// URLs específicas para cada hoja de Google Sheets
const sheetUrls = {
    academico: '',
    civico: '',
    vicerrectorado: ''
};

// Configurar eventos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Configurar eventos para los botones de pestañas
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        // Función para manejar el cambio de pestaña
        function handleTabChange(e) {
            e.preventDefault(); // Prevenir comportamiento por defecto
            e.stopPropagation(); // Detener propagación del evento
            
            // Remover clase active de todos los botones
            tabButtons.forEach(b => b.classList.remove('active'));
            // Añadir clase active al botón clickeado/tocado
            button.classList.add('active');
            // Actualizar la pestaña actual
            currentTab = button.getAttribute('data-tab');
            // Cargar los datos de la nueva pestaña
            loadData();
        }

        // Agregar eventos tanto para click como para touch
        button.addEventListener('click', handleTabChange);
        button.addEventListener('touchstart', handleTabChange, { passive: false });
    });

    // Cargar datos iniciales
    loadData();
});

async function loadData() {
    const url = sheetUrls[currentTab];
    
    if (!url) {
        cronogramas[currentTab] = mockData[currentTab];
        renderTable(true);
        return;
    }

    showLoading();

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const csvText = await response.text();
        
        Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true,
            complete: function(results) {
                if (results.errors.length > 0) {
                    console.error('Errores al parsear CSV:', results.errors);
                }
                
                // Limpiar headers (remover espacios)
                const cleanData = results.data.map(row => {
                    const cleanRow = {};
                    Object.keys(row).forEach(key => {
                        const cleanKey = key.trim();
                        cleanRow[cleanKey] = row[key];
                    });
                    return cleanRow;
                });

                // Filtrar filas vacías
                const filteredData = cleanData.filter(row => {
                    return Object.values(row).some(value => 
                        value !== null && value !== undefined && value !== ''
                    );
                });
                
                cronogramas[currentTab] = filteredData;
                renderTable();
            },
            error: function(error) {
                showError('Error al procesar los datos: ' + error.message);
            }
        });

    } catch (error) {
        showError('Error al cargar los datos: ' + error.message + '. Verifica que el Google Sheet esté publicado correctamente.');
    }
}

function showLoading() {
    document.getElementById('content').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Cargando cronograma ${currentTab}...</p>
        </div>
    `;
}

function showError(message) {
    document.getElementById('content').innerHTML = `
        <div class="error">
            ⚠️ ${message}
        </div>
        <div class="empty-state">
            <div style="font-size: 4rem; margin-bottom: 20px;">📊</div>
            <h3>Error al cargar datos</h3>
            <p>Verifica que el Google Sheet esté publicado correctamente y que contenga las hojas correspondientes.</p>
        </div>
    `;
}

function renderTable(isDemo = false) {
    const data = cronogramas[currentTab];
    const content = document.getElementById('content');

    if (!data || data.length === 0) {
        content.innerHTML = `
            <div class="empty-state">
                <div style="font-size: 4rem; margin-bottom: 20px;">📋</div>
                <h3>No hay datos disponibles</h3>
                <p>No se encontraron datos en la hoja ${currentTab}. Verifica que la hoja contenga información.</p>
            </div>
        `;
        return;
    }

    let tableHtml = '';
    
    if (currentTab === 'academico') {
        tableHtml = renderAcademicoTable(data);
    } else if (currentTab === 'civico') {
        tableHtml = renderCivicoTable(data);
    } else if (currentTab === 'vicerrectorado') {
        tableHtml = renderVicerrectoradoTable(data);
    }

    content.innerHTML = `
        ${isDemo ? '<div class="demo-notice">Vista de demostración: los datos mostrados son ficticios y no provienen de Google Sheets.</div>' : ''}
        <div class="table-container">
            <div class="table-wrapper">
                ${tableHtml}
            </div>
        </div>
    `;
}

function renderAcademicoTable(data) {
    // Detectar las columnas disponibles
    const availableColumns = Object.keys(data[0] || {}).filter(key => key.trim() !== '');
    
    if (availableColumns.length === 0) {
        return `<div class="empty-state"><p>No se detectaron columnas válidas en los datos.</p></div>`;
    }

    let html = '<table><thead><tr>';
    
    availableColumns.forEach(header => {
        html += `<th>${header}</th>`;
    });
    html += '</tr></thead><tbody>';

    data.forEach((row, index) => {
        const statusClass = index % 3 === 0 ? 'status-active' : index % 3 === 1 ? 'status-pending' : 'status-completed';
        html += '<tr>';
        
        availableColumns.forEach((column, colIndex) => {
            const value = row[column] || '';
            if (colIndex === 0) {
                html += `<td><span class="status-indicator ${statusClass}"></span>${value}</td>`;
            } else {
                html += `<td>${value}</td>`;
            }
        });
        
        html += '</tr>';
    });

    html += '</tbody></table>';
    return html;
}

function renderCivicoTable(data) {
    return renderAcademicoTable(data); // Reutilizar la misma función para mantener consistencia
}

function renderVicerrectoradoTable(data) {
    return renderAcademicoTable(data); // Reutilizar la misma función para mantener consistencia
}
