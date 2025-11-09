// Funciones relacionadas con la manipulación de PDFs

/**
 * Carga un archivo PDF y extrae su contenido para llenar el formulario.
 */
async function loadPDF() {
    console.log("Cargando archivo PDF...");
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/pdf';
    input.onchange = async e => {
        const file = e.target.files[0];
        const fileReader = new FileReader();
        fileReader.onload = async function() {
            const typedarray = new Uint8Array(this.result);
            const pdf = await pdfjsLib.getDocument(typedarray).promise;
            const numPages = pdf.numPages;
            let textContent = '';

            for (let i = 1; i <= numPages; i++) {
                const page = await pdf.getPage(i);
                const content = await page.getTextContent();
                const textItems = content.items.map(item => item.str);
                textContent += textItems.join(' ') + ' ';
            }

            fillFormFromPDF(textContent);
        };
        fileReader.readAsArrayBuffer(file);
    };
    input.click();
}

/**
 * Llena el formulario con los datos extraídos del PDF.
 * @param {string} text El texto extraído del PDF.
 */
function fillFormFromPDF(text) {
    console.log("Llenando formulario con datos del PDF...");

    // Limpiar el texto del PDF
    const cleanedText = cleanText(text);
    console.log("Texto limpio del PDF:", cleanedText);

    // Dividir el texto en líneas
    const lines = cleanedText.split('\n');
    console.log("Líneas del texto:", lines);

    // Asignar valores predefinidos
    const institutionName = "Liceo Bolivariano Juan del Carmen Piñero";
    document.getElementById('institutionName').textContent = institutionName;

    const address = "Carretera principal via al tocuyo sector Sabana Grande";
    document.getElementById('institutionAddress').textContent = address;

    const cityAndPhone = "Sanare-Lara";
    document.getElementById('institutionContact').textContent = cityAndPhone;

    // Extraer datos del PDF
    const schoolYearMatch = cleanedText.match(/Año Escolar:\s*(.+?)(?=No\. de Lista:)/);
    const listNumberMatch = cleanedText.match(/No\. de Lista:\s*(\d+)/);
    const sectionPositionMatch = cleanedText.match(/Posición en la Sección:\s*(\d+)/);
    const gradeMatch = cleanedText.match(/Año o Grado:\s*(.+?)(?=Sección:)/);
    const sectionMatch = cleanedText.match(/Sección:\s*["]?([A-Z])["]?/);
    const studentNameMatch = cleanedText.match(/Estudiante:\s*(.+?)(?=C\.I:)/);
    const ciMatch = cleanedText.match(/C\.I:\s*([\d.]+)/);
    const lapsoMatch = cleanedText.match(/Lapso:\s*(.+?)(?=Fecha:)/);
    const observationsMatch = cleanedText.match(/OBSERVACIONES:\s*(.+?)(?=Firma:)/);

    // Asignar valores extraídos
    if (schoolYearMatch) document.querySelector('input[placeholder="Año Escolar"]').value = schoolYearMatch[1].trim();
    if (listNumberMatch) document.getElementById('listNumber').value = listNumberMatch[1].trim();
    if (sectionPositionMatch) document.getElementById('sectionPosition').textContent = sectionPositionMatch[1].trim();
    if (gradeMatch) document.querySelector('input[placeholder="Año o Grado"]').value = gradeMatch[1].trim();
    if (sectionMatch) document.getElementById('section').value = sectionMatch[1].trim();
    if (studentNameMatch) document.getElementById('studentName').value = studentNameMatch[1].trim();
    if (ciMatch) document.querySelector('input[placeholder="C.I"]').value = ciMatch[1].trim();
    if (observationsMatch) document.querySelector('textarea[placeholder="OBSERVACIONES"]').value = observationsMatch[1].trim();

    // Obtener el lapso seleccionado
    let lapso = '1'; // Valor por defecto
    if (lapsoMatch) {
        lapso = lapsoMatch[1].trim();
        document.getElementById('lapso').value = lapso;
    }
    
    console.log("Lapso detectado:", lapso);

    // Limpiar tabla de materias
    const subjectsTableBody = document.getElementById('subjectsTableBody');
    subjectsTableBody.innerHTML = '';

    // Lista de materias esperadas
    const expectedSubjects = [
        "LENGUAJE Y LITERATURA",
        "IDIOMAS",
        "MATEMÁTICAS",
        "EDUCACIÓN FÍSICA",
        "BIOLOGÍA, AMBIENTE Y TECNOLOGÍA",
        "ARTE Y PATRIMONIO",
        "GEOG. HIST. Y CIUDADANÍA.",
        "ORIENTACIÓN VOCACIONAL",
        "P. G. C. R. P."
    ];

    // Procesar cada línea del texto
    for (const line of lines) {
        for (const subject of expectedSubjects) {
            const subjectPattern = subject.replace(/\./g, '\\.');
            
            // Expresión regular para capturar hasta 3 calificaciones
            const regex = new RegExp(
                `${subjectPattern}\\s+` +
                `([A-I]|\\d{1,2}(?:\\.\\d{1,2})?)` + // Lapso 1 (obligatorio)
                `(?:\\s+([A-I]|\\d{1,2}(?:\\.\\d{1,2})?))?` + // Lapso 2 (opcional)
                `(?:\\s+([A-I]|\\d{1,2}(?:\\.\\d{1,2})?))?`, // Lapso 3 (opcional)
                'i'
            );
            
            const match = line.match(regex);
            
            if (match && match[1]) { // Al menos debe tener calificación para lapso 1
                console.log(`Materia encontrada: ${subject}`);
                
                const newRow = document.createElement('tr');
                newRow.classList.add('subject');

                // Determinar qué calificaciones mostrar según el lapso
                let lap1Value = match[1].trim();
                let lap2Value = (lapso >= '2' && match[2]) ? match[2].trim() : '';
                let lap3Value = (lapso === '3' && match[3]) ? match[3].trim() : '';

                console.log(`Asignando calificaciones: Lap1=${lap1Value}, Lap2=${lap2Value}, Lap3=${lap3Value}`);

                // Manejar salto de línea para materias largas
                const subjectText = subject === "BIOLOGÍA, AMBIENTE Y TECNOLOGÍA" ? 
                    "BIOLOGÍA, AMBIENTE\nY TECNOLOGÍA" : subject;

                newRow.innerHTML = `
                    <td class="border border-gray-300 p-1">
                        <textarea class="w-full p-1 border border-gray-300" style="white-space: pre-line;" required>${subjectText}</textarea>
                    </td>
                    <td class="border border-gray-300 p-1">
                        <input type="text" class="lap1 w-full p-1" value="${lap1Value}" onblur="calculateDefinitive()" ${lapso >= '1' ? 'required' : ''}>
                    </td>
                    <td class="border border-gray-300 p-1">
                        <input type="text" class="lap2 w-full p-1" value="${lap2Value}" onblur="calculateDefinitive()" ${lapso >= '2' ? 'required' : ''}>
                    </td>
                    <td class="border border-gray-300 p-1">
                        <input type="text" class="lap3 w-full p-1" value="${lap3Value}" onblur="calculateDefinitive()" ${lapso === '3' ? 'required' : ''}>
                    </td>
                    <td class="border border-gray-300 p-1 definitive"></td>
                    <td class="border border-gray-300 p-1">
                        <button onclick="removeSubject(this)" class="bg-red-500 text-white px-2 py-1 rounded">Eliminar</button>
                    </td>
                `;
                subjectsTableBody.appendChild(newRow);
            }
        }
    }

    // Recalcular promedios después de llenar el formulario
    calculateDefinitive();
}

/**
 * Guarda el boletín actual como un PDF editable.
 */
function saveEditablePDF() {
    console.log("Guardando boletín como PDF editable...");

    // Guardar las observaciones en la base de datos antes de generar el PDF
    const studentName = document.getElementById('studentName').value;
    const section = document.getElementById('section').value;
    const lapso = document.getElementById('lapso').value;
    const observations = document.querySelector('textarea[placeholder="OBSERVACIONES"]').value;

    if (!db) {
        console.error("La base de datos no está inicializada.");
        alert('La base de datos no está inicializada.');
        return;
    }

    // Guardar las observaciones en la base de datos
    const stmt = db.prepare('SELECT * FROM boletines WHERE studentName = ? AND section = ? AND lapso = ?');
    stmt.bind([studentName, section, lapso]);
    stmt.step();
    const existingRecord = stmt.getAsObject();

    if (existingRecord && existingRecord.studentName) {
        // Actualizar el registro existente
        console.log("Actualizando registro existente...");
        db.run('UPDATE boletines SET observations = ? WHERE studentName = ? AND section = ? AND lapso = ?',
            [observations, studentName, section, lapso]);
    } else {
        // Insertar un nuevo registro
        console.log("Insertando nuevo registro...");
        db.run('INSERT INTO boletines (section, studentName, lapso, observations) VALUES (?, ?, ?, ?)',
            [section, studentName, lapso, observations]);
    }

    // Generar el PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Agregar el logo al lado del título "BOLETÍN DE CALIFICACIONES"
    const logoUrl = 'https://i.imgur.com/xoKHG4Y.jpeg';
    const logoWidth = 30;
    const logoHeight = 30;
    const titleX = 105;
    const titleY = 45;
    const logoX = titleX + 60;
    const logoY = titleY - 10;
    doc.addImage(logoUrl, 'JPEG', logoX, logoY, logoWidth, logoHeight);

    // Usar valores predefinidos
    const institutionName = "Liceo Bolivariano Juan del Carmen Piñero";
    const institutionAddress = "Carretera principal via al tocuyo sector Sabana Grande";
    const institutionContact = "Sanare-Lara";
    const schoolYear = document.querySelector('input[placeholder="Año Escolar"]') ? document.querySelector('input[placeholder="Año Escolar"]').value : '';
    const listNumber = document.getElementById('listNumber').value;
    const grade = document.querySelector('input[placeholder="Año o Grado"]') ? document.querySelector('input[placeholder="Año o Grado"]').value : '';
    const ci = document.querySelector('input[placeholder="C.I"]') ? document.querySelector('input[placeholder="C.I"]').value : '';
    const date = new Date().toLocaleDateString();

    doc.setFontSize(18);
    doc.text("Boletín de Calificaciones", 105, 15, { align: "center" });

    doc.setFontSize(10);
    doc.text(institutionName, 10, 25);
    doc.text(institutionAddress, 10, 30);
    doc.text(institutionContact, 10, 35);
    doc.text("Año Escolar: " + schoolYear, 150, 25);
    doc.text("No. de Lista: " + listNumber, 150, 30);

    doc.setFontSize(12);
    doc.text("BOLETÍN DE CALIFICACIONES", 105, 45, { align: "center" });
    doc.setFontSize(10);
    doc.text("Año o Grado: " + grade, 10, 55);
    doc.text("Sección: " + section, 10, 60);
    doc.text("Estudiante: " + studentName, 10, 65);
    doc.text("C.I: " + ci, 10, 70);
    doc.text("Lapso: " + lapso, 10, 75);
    doc.text("Fecha: " + date, 10, 80);

    let y = 85;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("ÁREAS DE FORMACIÓN", 10, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Lap. 1", 70, y);
    doc.text("Lap. 2", 110, y);
    doc.text("Lap. 3", 150, y);
    doc.text("Definit.", 190, y);

    // Iterar sobre las materias y agregarlas al PDF
    const subjects = document.querySelectorAll('.subject');
    subjects.forEach(subject => {
        y += 10;
        const subjectName = subject.querySelector('textarea').value;
        const lap1 = subject.querySelector('.lap1').value;
        const lap2 = subject.querySelector('.lap2').value;
        const lap3 = subject.querySelector('.lap3').value;
        const definitive = subject.querySelector('.definitive').textContent;

        doc.text(subjectName, 10, y);
        doc.text(String(lap1 || ''), 70, y);
        doc.text(String(lap2 || ''), 110, y);
        doc.text(String(lap3 || ''), 150, y);
        doc.text(String(definitive || ''), 190, y);
    });

    // Promedios
    y += 20;
    doc.setFont("helvetica", "bold");
    doc.text("Promedios:", 10, y);
    doc.setFont("helvetica", "normal");
    doc.text("Lapso: " + document.getElementById('lapsoAverage').textContent, 10, y + 10);
    doc.text("Prom.del Estudiante: " + document.getElementById('studentAverage').textContent, 10, y + 20);
    doc.text("Calificación Literal: " + document.getElementById('literalGrade').textContent, 10, y + 30);

    y += 40;
    doc.setFont("helvetica", "bold");
    doc.text("OBSERVACIONES:", 10, y);
    doc.setFont("helvetica", "normal");
    const splitObservations = doc.splitTextToSize(observations || "Sin observaciones", 180);
    doc.text(splitObservations, 10, y + 10);

    // Ajustar posición para firma y sello
    y += 20 + (splitObservations.length * 5);

    doc.setFont("helvetica", "bold");
    doc.text("Firma:", 10, y);
    doc.text("Docente Guía", 10, y + 10);
    doc.text("Sello:", 10, y + 20);

    // Guardar el PDF con el nombre y la cédula del estudiante
    const fileName = `boletín_editable_${studentName}_${ci}.pdf`;
    doc.save(fileName);

    // Limpiar el formulario después de guardar el PDF
    clearForm();
}

/**
 * Descarga todos los boletines de la sección y lapso actual como un único PDF.
 */
async function downloadAllPDFs() {
    console.log("Descargando todos los boletines como PDF...");

    // Guardar las observaciones del boletín actual en la base de datos
    const studentName = document.getElementById('studentName').value;
    const section = document.getElementById('section').value;
    const lapso = document.getElementById('lapso').value;
    const observations = document.querySelector('textarea[placeholder="OBSERVACIONES"]').value;

    if (!db) {
        console.error("La base de datos no está inicializada.");
        alert('La base de datos no está inicializada.');
        return;
    }

    // Guardar las observaciones del boletín actual en la base de datos
    const stmt = db.prepare('SELECT * FROM boletines WHERE studentName = ? AND section = ? AND lapso = ?');
    stmt.bind([studentName, section, lapso]);
    stmt.step();
    const existingRecord = stmt.getAsObject();

    if (existingRecord && existingRecord.studentName) {
        // Actualizar el registro existente
        console.log("Actualizando registro existente...");
        db.run('UPDATE boletines SET observations = ? WHERE studentName = ? AND section = ? AND lapso = ?',
            [observations, studentName, section, lapso]);
    } else {
        // Insertar un nuevo registro
        console.log("Insertando nuevo registro...");
        db.run('INSERT INTO boletines (section, studentName, lapso, observations) VALUES (?, ?, ?, ?)',
            [section, studentName, lapso, observations]);
    }

    // Obtener todos los boletines para la sección y lapso
    const boletines = await loadAllBoletinesForSection(section, lapso);

    if (boletines.length === 0) {
        console.error("No hay estudiantes registrados para esta sección y lapso.");
        alert("No hay estudiantes registrados para esta sección y lapso.");
        return;
    }

    // Calcular promedios
    let totalSum = 0;
    boletines.forEach(boletin => {
        totalSum += parseFloat(boletin.average);
    });
    const sectionAverage = (totalSum / boletines.length).toFixed(2);

    // Calcular posiciones
    let position = 1;
    const averagesWithPosition = boletines.map((boletin, index) => {
        if (index > 0 && boletin.average < boletines[index - 1].average) {
            position = index + 1;
        }
        return { ...boletin, position };
    });

    // Generar PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const yearOrGrade = document.querySelector('input[placeholder="Año o Grado"]').value;
    const schoolYear = document.querySelector('input[placeholder="Año Escolar"]').value;

    // Generar PDF para cada estudiante
    let pageNumber = 1;
    
    for (const boletin of averagesWithPosition) {
        if (pageNumber > 1) doc.addPage();

        const studentName = boletin.studentName;
        const average = boletin.average;
        const ci = boletin.ci;
        const listNumber = boletin.listNumber;
        const observations = boletin.observations;
        const studentPosition = boletin.position;

        console.log("Observaciones recuperadas para", studentName, ":", observations);

        // Agregar el logo al lado del título "BOLETÍN DE CALIFICACIONES"
        const logoUrl = 'https://i.imgur.com/xoKHG4Y.jpeg';
        const logoWidth = 30;
        const logoHeight = 30;
        const titleX = 105;
        const titleY = 45;
        const logoX = titleX + 60;
        const logoY = titleY - 10;
        doc.addImage(logoUrl, 'JPEG', logoX, logoY, logoWidth, logoHeight);

        // Encabezado
        doc.setFontSize(10);
        doc.text("Liceo Bolivariano Juan del Carmen Piñero", 10, 25);
        doc.text("Carretera principal via al tocuyo sector Sabana Grande", 10, 30);
        doc.text("Sanare-Lara", 10, 35);
        doc.text("Año Escolar: " + schoolYear, 150, 25);
        doc.text("No. de Lista: " + listNumber, 150, 30);

        doc.setFontSize(12);
        doc.text("BOLETÍN DE CALIFICACIONES", 105, 45, { align: "center" });
        doc.setFontSize(10);
        doc.text("Año o Grado: " + yearOrGrade, 10, 55);
        doc.text("Sección: " + section, 10, 60);
        doc.text("Estudiante: " + studentName, 10, 65);
        doc.text("C.I: " + ci, 10, 70);
        doc.text("Lapso: " + lapso, 10, 75);
        doc.text("Fecha: " + new Date().toLocaleDateString(), 10, 80);

        // Materias
        let y = 85;
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text("ÁREAS DE FORMACIÓN", 10, y);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text("Lap. 1", 70, y);
        doc.text("Lap. 2", 110, y);
        doc.text("Lap. 3", 150, y);
        doc.text("Definit.", 190, y);

        // Obtener las calificaciones de la base de datos para este estudiante
        const stmt4 = db.prepare('SELECT subjectName, lap1, lap2, lap3, definitive FROM saved_boletines WHERE studentName = ? AND section = ? AND lapso = ?');
        stmt4.bind([studentName, section, lapso]);

        // Variables para calcular la calificación literal
        let literalTotalSum = 0;
        let literalTotalSubjects = 0;

        while (stmt4.step()) {
            const subjectRow = stmt4.getAsObject();
            y += 10;
            doc.text(subjectRow.subjectName, 10, y);
            doc.text(String(subjectRow.lap1 || ''), 70, y);
            doc.text(String(subjectRow.lap2 || ''), 110, y);
            doc.text(String(subjectRow.lap3 || ''), 150, y);
            doc.text(String(subjectRow.definitive || ''), 190, y);

            // Verificar si es una materia literal para calcular el promedio literal
            const isLiteral = ['A', 'B', 'C', 'D', 'E'].includes(subjectRow.definitive);
            if (isLiteral) {
                const numericValue = getNumericGrade(subjectRow.definitive);
                literalTotalSum += numericValue;
                literalTotalSubjects++;
            }
        }

        // Calcular el promedio literal
        const literalAverage = literalTotalSubjects > 0 ? (literalTotalSum / literalTotalSubjects) : 0;
        const literalGradeDisplay = literalTotalSubjects > 0 ? getLiteralGrade(literalAverage, true) : 'Sin calificación literal';

        // Promedios
        y += 20;
        doc.setFont("helvetica", "bold");
        doc.text("Promedios:", 10, y);
        doc.setFont("helvetica", "normal");
        doc.text(`Prom. del Estudiante: ${average}`, 10, y + 10);
        doc.text(`Promedio de la Sección: ${sectionAverage}`, 10, y + 20);
        doc.text(`Calificación Literal: ${literalGradeDisplay}`, 10, y + 30);
        doc.text(`Posición en la Sección: ${studentPosition}`, 10, y + 40);

        // Observaciones
        y += 50;
        doc.setFont("helvetica", "bold");
        doc.text("OBSERVACIONES:", 10, y);
        doc.setFont("helvetica", "normal");
        const splitObservations = doc.splitTextToSize(observations || "Sin observaciones", 180);
        doc.text(splitObservations, 10, y + 10);

        // Firma
        y += 20 + (splitObservations.length * 5);
        doc.setFont("helvetica", "bold");
        doc.text("Firma:", 10, y);
        doc.text("Docente Guía", 10, y + 10);
        doc.text("Sello:", 10, y + 20);

        pageNumber++;
    }

    doc.save(`boletines_${yearOrGrade}_seccion_${section}_lapso_${lapso}.pdf`);
    
    // Limpiar la base de datos y el formulario
    db.run('DELETE FROM boletines');
    db.run('DELETE FROM saved_boletines');
    clearForm();
}