// Configuración y constantes globales
const CONFIG = {
    correctPassword: '1',
    validLicenseCode: '2',
    problematicSubjects: [
        "BIOLOGÍA, AMBIENTE Y TECNOLOGÍA",
        "GEOG. HIST. Y CIUDADANÍA.",
        "P. G. C. R. P",
        "FORMACIÓN PARA LA S. N."
    ]
};

// Configurar PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js';

// Variables globales
let db;

// Inicialización de la aplicación
window.onload = async function() {
    console.log("Página cargada. Verificando conexión a Internet...");
    
    if (!navigator.onLine) {
        console.error("No hay conexión a Internet.");
        alert('No hay conexión a Internet. El programa no se puede cargar.');
        document.body.innerHTML = '<h1 class="text-center">No hay conexión a Internet. Por favor, verifique su conexión.</h1>';
        return;
    }
    
    console.log("Conexión a Internet verificada. Inicializando base de datos...");
    await initDB();
    
    // Configurar eventos
    setupEventListeners();
};

// Configuración de event listeners
function setupEventListeners() {
    // Agregar eventos de teclado a los campos de entrada
    addEnterKeyListeners();

    // Validación en tiempo real para el campo de contraseña
    document.getElementById('password').addEventListener('input', function () {
        const password = this.value;
        const passwordError = document.getElementById('passwordError');
        if (password.length < 1) {
            passwordError.textContent = 'La contraseña debe tener al menos 1 caracter.';
            passwordError.style.color = 'red';
        } else {
            passwordError.textContent = '';
        }
    });

    // Validación en tiempo real para el campo de código de licencia
    document.getElementById('licenseCode').addEventListener('input', function () {
        const licenseCode = this.value;
        const licenseError = document.getElementById('licenseError');
        if (licenseCode.length !== 1) {
            licenseError.textContent = 'El código de licencia debe tener 1 caracter.';
            licenseError.style.color = 'red';
        } else {
            licenseError.textContent = '';
        }
    });
}

// Función principal de login
function login() {
    console.log("Iniciando sesión...");
    const password = document.getElementById('password').value;
    const licenseCode = document.getElementById('licenseCode').value;

    // Verificar si la licencia ha expirado
    if (!checkLicense()) {
        console.error("Licencia expirada.");
        alert('Su licencia ha expirado. Por favor, renueve.');
        return;
    }

    if (password === CONFIG.correctPassword && licenseCode === CONFIG.validLicenseCode) {
        console.log("Inicio de sesión exitoso.");
        document.getElementById('loginSection').classList.add('hidden');
        document.getElementById('boletinSection').classList.remove('hidden');
        const institutionName = extractInstitutionName();
        console.log("Nombre de la Institución:", institutionName);
    } else {
        console.error("Contraseña incorrecta o código de licencia no ingresado.");
        alert('Contraseña incorrecta o código de licencia no ingresado. Inténtelo de nuevo.');
    }
}

// Utilidades generales
function addEnterKeyListeners() {
    document.addEventListener('keydown', function(event) {
        if (event.target.tagName === 'INPUT' && event.key === 'Enter') {
            event.preventDefault();
            const inputs = Array.from(document.querySelectorAll('input'));
            const currentIndex = inputs.indexOf(event.target);
            
            if (currentIndex !== -1 && currentIndex < inputs.length - 1) {
                const nextInput = inputs[currentIndex + 1];
                nextInput.focus();
            }
        }
    });
}

function cleanText(text) {
    return text.replace(/\s+/g, ' ').trim();
}

function extractInstitutionName() {
    console.log("Extrayendo nombre de la institución...");
    const institutionInput = document.querySelector('input[placeholder="Nombre de la Institución"]');
    const institutionName = institutionInput ? institutionInput.value : '';
    return institutionName.trim();
}