// Funciones relacionadas con la interfaz de usuario

/**
 * Muestra un cuadro de diálogo con el manual del usuario.
 */
function showManual() {
    console.log("Mostrando manual del usuario...");
    const manualContent = `
        <h1 class="text-lg font-bold mb-4">Manual del Usuario para el Sistema de Boletín de Calificaciones (KlificaWeb)</h1>
        <h2 class="text-md font-bold mb-2">Introducción</h2>
        <p class="mb-4"><strong>KlificaWeb</strong> es una aplicación web diseñada para gestionar boletines de calificaciones de estudiantes. Permite a los usuarios ingresar calificaciones, generar reportes en PDF y manejar la información de manera eficiente. Este manual proporciona una guía paso a paso sobre cómo utilizar la aplicación, asegurando que los usuarios puedan aprovechar al máximo sus funcionalidades.</p>

 <h2 class="text-md font-bold mb-2">Requisitos Previos</h2>
                <p class="mb-4">Antes de comenzar, asegúrate de tener:</p>
                <ul class="list-disc pl-5 mb-4">
                    <li>Un navegador web moderno (Chrome, Firefox, Edge, etc.).</li>
                    <li>Conexión a Internet.</li>
                    <li>Credenciales de acceso (contraseña y código de licencia).</li>
                </ul>

                <h2 class="text-md font-bold mb-2">Iniciar Sesión</h2>
                <ol class="list-decimal pl-5 mb-4">
                    <li><strong>Accede a la aplicación</strong>: Abre tu navegador y dirígete a la URL donde está alojada la aplicación KlificaWeb.</li>
                    <li><strong>Ingresa tus credenciales</strong>:
                        <ul class="list-disc pl-5">
                            <li><strong>Contraseña</strong>: Escribe la contraseña en el campo correspondiente.</li>
                            <li><strong>Código de Licencia</strong>: Escribe el código de licencia en el campo correspondiente.</li>
                        </ul>
                    </li>
                    <li><strong>Haz clic en "Iniciar Sesión"</strong>: Si las credenciales son correctas, accederás a la sección de gestión de boletines.</li>
                </ol>

                <h2 class="text-md font-bold mb-2">Gestión de Boletines</h2>
                <h3 class="text-sm font-bold mb-2">1. Ingreso de Datos del Estudiante</h3>
                <p class="mb-4">Una vez que hayas iniciado sesión, verás el formulario para ingresar los datos del estudiante.</p>
                <ul class="list-disc pl-5 mb-4">
                    <li><strong>Nombre de la Institución</strong>: Se mostrará automáticamente.</li>
                    <li><strong>Año Escolar</strong>: Ingresa el año escolar correspondiente (ejemplo: 2023-2024).</li>
                    <li><strong>No. de Lista</strong>: Ingresa el número de lista del estudiante (ejemplo: 15).</li>
                    <li><strong>Posición en la Sección</strong>: Se mostrará automáticamente después de ingresar los datos.</li>
                    <li><strong>Año o Grado</strong>: Ingresa el año o grado del estudiante (ejemplo: 5to).</li>
                    <li><strong>Sección</strong>: Ingresa la sección a la que pertenece el estudiante (ejemplo: A).</li>
                    <li><strong>Nombre del Estudiante</strong>: Ingresa el nombre completo del estudiante (ejemplo: Juan Pérez).</li>
                    <li><strong>C.I.</strong>: Ingresa la cédula de identidad del estudiante (ejemplo: 12345678).</li>
                    <li><strong>Lapso</strong>: Ingresa el lapso académico correspondiente (ejemplo: 1, 2 o 3).</li>
                </ul>

                <h3 class="text-sm font-bold mb-2">2. Ingreso de Calificaciones</h3>
                <ul class="list-disc pl-5 mb-4">
                    <li><strong>Materias</strong>: Puedes agregar materias haciendo clic en el botón "Agregar Materia". Se abrirá una nueva fila en la tabla de materias.</li>
                    <li><strong>Calificaciones</strong>: Para cada materia, ingresa las calificaciones de los tres lapsos en los campos correspondientes. Las calificaciones pueden ser numéricas (0-20) o literales (A, B, C, D, E, I).</li>
                    <li><strong>Definitiva</strong>: La calificación definitiva se calculará automáticamente en función de las calificaciones ingresadas.</li>
                </ul>

                <h3 class="text-sm font-bold mb-2">3. Observaciones</h3>
                <p class="mb-4">En el campo de "OBSERVACIONES", puedes ingresar cualquier comentario adicional sobre el estudiante (ejemplo: "Excelente comportamiento en clase").</p>

                <h3 class="text-sm font-bold mb-2">4. Cálculo de Promedios</h3>
                <p class="mb-4">Los promedios del estudiante, de la sección y del lapso se calcularán automáticamente y se mostrarán en la parte inferior del formulario. Asegúrate de ingresar todas las calificaciones para obtener resultados precisos.</p>

                <h3 class="text-sm font-bold mb-2">5. Generación de Reportes</h3>
                <ul class="list-disc pl-5 mb-4">
                    <li><strong>Cargar PDF</strong>: Si tienes un archivo PDF con la información del estudiante, puedes cargarlo haciendo clic en el botón "Cargar PDF". La aplicación extraerá automáticamente los datos y llenará el formulario.</li>
                    <li><strong>Guardar PDF Editable</strong>: Haz clic en "Guardar PDF Editable" para generar un PDF que puedes descargar y editar. El nombre del archivo se generará automáticamente con el formato <code>boletín_editable_NombreEstudiante_CI.pdf</code>.</li>
                    <li><strong>Descargar Todos los Boletines</strong>: Haz clic en "Descargar Todos los Boletines" para generar un único PDF con todos los boletines de la sección y lapso actual. El nombre del archivo será <code>boletines_AñoGrado_seccion_Lapso.pdf</code>.</li>
                    <li><strong>Imprimir</strong>: Haz clic en "Imprimir" para imprimir el boletín actual. Asegúrate de que tu impresora esté configurada correctamente.</li>
                </ul>

                <h3 class="text-sm font-bold mb-2">6. Limpiar Formulario</h3>
                <p class="mb-4">Si deseas reiniciar el formulario, haz clic en "Limpiar Formulario". Esto eliminará todos los datos ingresados y restablecerá los valores predeterminados.</p>

                <h2 class="text-md font-bold mb-2">Cierre de Sesión</h2>
                <p class="mb-4">Para cerrar sesión, simplemente cierra la pestaña del navegador o recarga la página. La aplicación no tiene un botón de cierre de sesión explícito, pero al recargar, se te pedirá que inicies sesión nuevamente.</p>

                <h2 class="text-md font-bold mb-2">Solución de Problemas</h2>
                <ul class="list-disc pl-5 mb-4">
                    <li><strong>No hay conexión a Internet</strong>: Asegúrate de que tu dispositivo esté conectado a Internet. La aplicación no funcionará sin conexión.</li>
                    <li><strong>Credenciales incorrectas</strong>: Verifica que la contraseña y el código de licencia sean correctos. Si olvidaste tus credenciales, contacta al administrador del sistema.</li>
                    <li><strong>Errores al cargar PDF</strong>: Asegúrate de que el archivo PDF sea válido y contenga la información necesaria. Contacta al programador.</li>
                </ul>

                <h2 class="text-md font-bold mb-2">Contacto</h2>
                <p class="mb-4">Si tienes preguntas o necesitas asistencia adicional, por favor comúnicate a este número +584120566572 o al correo amadokarlos885@gmail.com. Proporciona detalles sobre el problema que estás experimentando para recibir una ayuda más efectiva.</p>
            `;

    

    // Crear un cuadro de diálogo con el contenido del manual
    const manualDialog = document.createElement('div');
    manualDialog.style.position = 'fixed';
    manualDialog.style.top = '50%';
    manualDialog.style.left = '50%';
    manualDialog.style.transform = 'translate(-50%, -50%)';
    manualDialog.style.backgroundColor = 'white';
    manualDialog.style.padding = '20px';
    manualDialog.style.border = '1px solid #ccc';
    manualDialog.style.borderRadius = '8px';
    manualDialog.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    manualDialog.style.zIndex = '1000';
    manualDialog.style.maxWidth = '600px';
    manualDialog.style.maxHeight = '80vh';
    manualDialog.style.overflowY = 'auto';

    // Agregar el contenido del manual
    manualDialog.innerHTML = manualContent;

    // Botón para cerrar el manual
    const closeButton = document.createElement('button');
    closeButton.textContent = 'Cerrar';
    closeButton.style.marginTop = '10px';
    closeButton.style.padding = '8px 16px';
    closeButton.style.backgroundColor = '#f44336';
    closeButton.style.color = 'white';
    closeButton.style.border = 'none';
    closeButton.style.borderRadius = '4px';
    closeButton.style.cursor = 'pointer';
    closeButton.onclick = () => document.body.removeChild(manualDialog);

    manualDialog.appendChild(closeButton);

    // Agregar el cuadro de diálogo al cuerpo del documento
    document.body.appendChild(manualDialog);
}

/**
 * Agrega una nueva fila para una materia en la tabla.
 */
function addSubject() {
    console.log("Agregando nueva materia...");
    const tableBody = document.getElementById('subjectsTableBody');
    const newRow = document.createElement('tr');
    newRow.classList.add('subject');
    
    newRow.innerHTML = `
        <td class="border border-gray-300 p-1">
            <textarea class="w-full p-1 border border-gray-300" style="white-space: pre-line;" placeholder="Materia" required></textarea>
        </td>
        <td class="border border-gray-300 p-1">
            <input type="text" class="lap1 w-full p-1" onblur="calculateDefinitive()" required>
        </td>
        <td class="border border-gray-300 p-1">
            <input type="text" class="lap2 w-full p-1" onblur="calculateDefinitive()" required>
        </td>
        <td class="border border-gray-300 p-1">
            <input type="text" class="lap3 w-full p-1" onblur="calculateDefinitive()" required>
        </td>
        <td class="border border-gray-300 p-1 definitive"></td>
        <td class="border border-gray-300 p-1">
            <button onclick="removeSubject(this)" class="bg-red-500 text-white px-2 py-1 rounded">Eliminar</button>
        </td>
    `;
    
    tableBody.appendChild(newRow);
}

/**
 * Elimina una fila de materia de la tabla.
 * @param {HTMLElement} button El botón que activó la función.
 */
function removeSubject(button) {
    console.log("Eliminando materia...");
    const row = button.closest('tr');
    row.remove();
    calculateDefinitive();
}

/**
 * Imprime el boletín actual.
 */
function printBoletin() {
    console.log("Imprimiendo boletín...");
    window.print();
}

/**
 * Limpia el formulario y restablece los valores predeterminados.
 */
function clearForm() {
    console.log("Limpiando formulario...");
    document.querySelector('input[placeholder="Año Escolar"]').value = '';
    document.getElementById('listNumber').value = '';
    document.getElementById('sectionPosition').textContent = '1';
    document.querySelector('input[placeholder="Año o Grado"]').value = '';
    document.getElementById('section').value = '';
    document.getElementById('studentName').value = '';
    document.querySelector('input[placeholder="C.I"]').value = '';
    document.getElementById('lapso').value = '';
    document.querySelector('textarea[placeholder="OBSERVACIONES"]').value = '';
    document.getElementById('subjectsTableBody').innerHTML = '';
    document.getElementById('studentAverage').textContent = '0.00';
    document.getElementById('sectionAverage').textContent = '0.00';
    document.getElementById('lapsoAverage').textContent = '0.00';
    document.getElementById('literalGrade').textContent = 'Sin calificación';
}

/**
 * Carga las materias correspondientes al grado seleccionado.
 */
function loadSubjectsByGrade() {
    const gradeInput = document.querySelector('input[placeholder="Año o Grado"]');
    const grade = gradeInput.value.trim().toLowerCase();

    let subjects = [];

    if (grade === '1ero' || grade === '1 ero') {
        subjects = [
            "LENGUAJE Y LITERATURA",
            "IDIOMAS",
            "MATEMÁTICAS",
            "EDUCACIÓN FÍSICA",
            "BIOLOGÍA, AMBIENTE\nY TECNOLOGÍA",
            "ARTE Y PATRIMONIO",
            "GEOG. HIST. Y CIUDADANÍA.",
            "ORIENTACIÓN VOCACIONAL",
            "P. G. C. R. P."
        ];
    } else if (grade === '2do' || grade === '2 do') {
        subjects = [
            "LENGUAJE Y LITERATURA",
            "IDIOMAS",
            "MATEMÁTICAS",
            "EDUCACIÓN FÍSICA",
            "BIOLOGÍA, AMBIENTE\nY TECNOLOGÍA",
            "ARTE Y PATRIMONIO",
            "GEOG. HIST. Y CIUDADANÍA.",
            "ORIENTACIÓN VOCACIONAL",
            "P. G. C. R. P."
        ];
    } else if (grade === '3ero' || grade === '3 ero') {
        subjects = [
            "LENGUAJE Y LITERATURA",
            "IDIOMAS",
            "MATEMÁTICAS",
            "EDUCACIÓN FÍSICA",
            "BIOLOGÍA, AMBIENTE\nY TECNOLOGÍA",
            "FÍSICA",
            "QUÍMICA",
            "GEOG. HIST. Y CIUDADANÍA.",
            "ORIENTACIÓN VOCACIONAL",
            "P. G. C. R. P."
        ];
    } else if (grade === '4to' || grade === '4 to') {
        subjects = [
            "LENGUAJE Y LITERATURA",
            "IDIOMAS",
            "MATEMÁTICAS",
            "EDUCACIÓN FÍSICA",
            "BIOLOGÍA, AMBIENTE\nY TECNOLOGÍA",
            "FÍSICA",
            "QUÍMICA",
            "GEOG. HIST. Y CIUDADANÍA.",
            "FORMACIÓN PARA LA S. N.",
            "ORIENTACIÓN VOCACIONAL",
            "P. G. C. R. P."
        ];
    } else if (grade === '5to' || grade === '5 to') {
        subjects = [
            "LENGUAJE Y LITERATURA",
            "IDIOMAS",
            "MATEMÁTICAS",
            "EDUCACIÓN FÍSICA",
            "FÍSICA",
            "QUÍMICA",
            "BIOLOGÍA, AMBIENTE\nY TECNOLOGÍA",
            "CIENCIAS DE LA TIERRA",
            "GEOG. HIST. Y CIUDADANÍA.",
            "FORMACIÓN PARA LA S. N.",
            "ORIENTACIÓN VOCACIONAL",
            "P. G. C. R. P."
        ];
    }

    if (subjects.length > 0) {
        const tableBody = document.getElementById('subjectsTableBody');
        tableBody.innerHTML = '';

        subjects.forEach(subject => {
            const newRow = document.createElement('tr');
            newRow.classList.add('subject');
            newRow.innerHTML = `
                <td class="border border-gray-300 p-1">
                    <textarea class="w-full p-1 border border-gray-300" style="white-space: pre-line;" required>${subject}</textarea>
                </td>
                <td class="border border-gray-300 p-1">
                    <input type="text" class="lap1 w-full p-1" onblur="calculateDefinitive()" required>
                </td>
                <td class="border border-gray-300 p-1">
                    <input type="text" class="lap2 w-full p-1" onblur="calculateDefinitive()" required>
                </td>
                <td class="border border-gray-300 p-1">
                    <input type="text" class="lap3 w-full p-1" onblur="calculateDefinitive()" required>
                </td>
                <td class="border border-gray-300 p-1 definitive"></td>
                <td class="border border-gray-300 p-1">
                    <button onclick="removeSubject(this)" class="bg-red-500 text-white px-2 py-1 rounded">Eliminar</button>
                </td>
            `;
            tableBody.appendChild(newRow);
        });
    }
}

function exportToExcel() {
    const table = document.getElementById('subjectsTableBody');
    const rows = table.querySelectorAll('tr');
    let csvContent = "data:text/csv;charset=utf-8,";

    // Encabezados de la tabla
    const headers = ["Materia", "Lapso 1", "Lapso 2", "Lapso 3", "Definitiva"];
    csvContent += headers.join(",") + "\r\n";

    // Datos de la tabla
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const rowData = Array.from(cells).map(cell => cell.textContent.trim()).join(",");
        csvContent += rowData + "\r\n";
    });

    // Crear enlace de descarga
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "boletin_calificaciones.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}