// Configuración de la API - ahora usa Netlify Functions
const API_BASE_URL = '';

// Funciones relacionadas con la base de datos
async function initDB() {
    console.log("Inicializando conexión con API...");
    try {
        const response = await fetch(`/api/health`);
        const data = await response.json();
        console.log("✅ Conexión con backend establecida:", data);
        return data.database === 'Connected';
    } catch (error) {
        console.error("❌ Error conectando con backend:", error);
        alert('Error de conexión con el servidor. La aplicación puede no funcionar correctamente.');
        return false;
    }
}

async function makeAPIRequest(endpoint, options = {}) {
    try {
        const url = `/api${endpoint}`;
        console.log(`Making API request to: ${url}`, options);
        
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error en la solicitud API:', error);
        throw error;
    }
}

/**
 * Verifica si la licencia está activa y no ha expirado.
 */
async function checkLicense() {
    try {
        const license = await makeAPIRequest('/licenses');
        
        if (license && license.expirationDate) {
            const currentDate = new Date();
            const expirationDate = new Date(license.expirationDate);

            if (expirationDate > currentDate) {
                console.log('Licencia activa hasta: ' + license.expirationDate);
                return true;
            } else {
                console.log('Licencia expirada.');
                alert('Su licencia ha expirado. Por favor, renueve.');
                return false;
            }
        } else {
            console.log('No se encontró ninguna licencia activa.');
            return false;
        }
    } catch (error) {
        console.error('Error verificando licencia:', error);
        // En caso de error, permitir el acceso para no bloquear la aplicación
        return true;
    }
}

/**
 * Guarda los datos de una materia en la base de datos.
 */
async function saveSubjectData(studentName, section, lapso, subjectName, lap1, lap2, lap3, definitive) {
    try {
        await makeAPIRequest('/saved-boletines', {
            method: 'POST',
            body: JSON.stringify({
                section,
                studentName,
                lapso,
                subjectName,
                lap1,
                lap2,
                lap3,
                definitive
            })
        });
        console.log("✅ Materia guardada correctamente");
    } catch (error) {
        console.error('Error guardando datos de materia:', error);
    }
}

/**
 * Guarda el promedio del estudiante en la base de datos.
 */
async function saveStudentAverage(studentName, section, lapso, average, ci) {
    try {
        const listNumber = document.getElementById('listNumber').value;
        const observations = document.querySelector('textarea[placeholder="OBSERVACIONES"]').value;

        await makeAPIRequest('/boletines', {
            method: 'POST',
            body: JSON.stringify({
                section,
                studentName,
                lapso,
                average,
                ci,
                listNumber,
                observations
            })
        });
        console.log("✅ Promedio del estudiante guardado correctamente");
    } catch (error) {
        console.error('Error guardando promedio del estudiante:', error);
    }
}

/**
 * Carga las materias guardadas para un estudiante específico.
 */
async function loadSavedSubjects(studentName, section, lapso) {
    try {
        const subjects = await makeAPIRequest(`/saved-boletines?studentName=${encodeURIComponent(studentName)}&section=${encodeURIComponent(section)}&lapso=${encodeURIComponent(lapso)}`);
        return subjects;
    } catch (error) {
        console.error('Error cargando materias guardadas:', error);
        return [];
    }
}

/**
 * Carga todos los boletines de una sección para generar PDF masivo.
 */
async function loadAllBoletinesForSection(section, lapso) {
    try {
        const boletines = await makeAPIRequest(`/boletines/seccion/${encodeURIComponent(section)}/lapso/${encodeURIComponent(lapso)}`);
        return boletines;
    } catch (error) {
        console.error('Error cargando boletines de sección:', error);
        return [];
    }
}

// Eliminar funciones de backup local ya que usamos base de datos remota
function backupDatabase() {
    console.log("Backup automático deshabilitado - usando base de datos remota");
}