// Funciones relacionadas con el cálculo de calificaciones

/**
 * Valida una calificación ingresada por el usuario.
 * @param {string} grade La calificación a validar.
 * @returns {number|null} La calificación validada o null si no es válida.
 */
function validateGrade(grade) {
    console.log("Validando calificación:", grade);
    const validGrades = ['A', 'B', 'C', 'D', 'E','I'];
    const numericGrade = parseFloat(grade);
    if (!isNaN(numericGrade) && numericGrade >= 1 && numericGrade <= 20) {
        console.log("Calificación válida (numérica):", numericGrade);
        return numericGrade;
    } else if (validGrades.includes(grade.toUpperCase())) {
        console.log("Calificación válida (literal):", grade.toUpperCase());
        switch (grade.toUpperCase()) {
            case 'A': return 20;
            case 'B': return 16;
            case 'C': return 13;
            case 'D': return 10;
            case 'E': return 5;
            case 'I': return 0;
        }
    }
    console.error("Calificación no válida:", grade);
    return null;
}

/**
 * Convierte una calificación literal en su equivalente numérico.
 * @param {string} grade La calificación literal (A, B, C, D, E).
 * @returns {number} El valor numérico correspondiente.
 */
function getNumericGrade(grade) {
    switch (grade.toUpperCase()) {
        case 'A': return 20;
        case 'B': return 16;
        case 'C': return 13;
        case 'D': return 10;
        case 'E': return 5;
        case 'I': return 0;
        default : return null;
    }
}

/**
 * Calcula la calificación definitiva para cada materia y el promedio del estudiante.
 */
function calculateDefinitive() {
    console.log("Calculando calificaciones definitivas...");
    const lapso = document.getElementById('lapso').value;
    const section = document.getElementById('section').value;
    const subjects = document.querySelectorAll('.subject');
    let numericTotalSum = 0;
    let numericTotalSubjects = 0;
    let literalTotalSum = 0;
    let literalTotalSubjects = 0;

    subjects.forEach(subject => {
        const subjectName = subject.querySelector('textarea').value;
        const lap1 = subject.querySelector('.lap1').value.trim().toUpperCase();
        const lap2 = subject.querySelector('.lap2').value.trim().toUpperCase();
        const lap3 = subject.querySelector('.lap3').value.trim().toUpperCase();

        let definitive = null;
        const isLiteral = ['A', 'B', 'C', 'D', 'E','I'].includes(lap1) || 
                         ['A', 'B', 'C', 'D', 'E','I'].includes(lap2) || 
                         ['A', 'B', 'C', 'D', 'E','I'].includes(lap3);

        if (isLiteral) {
            // Calcular para materias literales
            const grades = [];
            if (lapso >= 1 && lap1 && ['A', 'B', 'C', 'D', 'E','I'].includes(lap1)) grades.push(lap1);
            if (lapso >= 2 && lap2 && ['A', 'B', 'C', 'D', 'E','I'].includes(lap2)) grades.push(lap2);
            if (lapso === '3' && lap3 && ['A', 'B', 'C', 'D', 'E','I'].includes(lap3)) grades.push(lap3);

            if (grades.length > 0) {
                // Calcular promedio numérico de las letras
                let sum = 0;
                grades.forEach(grade => {
                    sum += getNumericGrade(grade);
                });
                const average = sum / grades.length;
                
                // Convertir el promedio numérico de vuelta a letra
                definitive = getLiteralGrade(average, false);
                
                // Acumular para el promedio general literal
                literalTotalSum += average;
                literalTotalSubjects++;
            } else {
                definitive = '0';
            }
        } else {
            // Calcular para materias numéricas
            const lap1Value = validateGrade(lap1);
            const lap2Value = validateGrade(lap2);
            const lap3Value = validateGrade(lap3);

            let average = 0;
            if (lapso === '1') {
                average = lap1Value;
            } else if (lapso === '2') {
                average = (lap1Value + lap2Value) / 2;
            } else if (lapso === '3') {
                average = (lap1Value + lap2Value + lap3Value) / 3;
            }

            definitive = Math.round(average);
            numericTotalSum += definitive;
            numericTotalSubjects++;
        }

        subject.querySelector('.definitive').textContent = definitive || '0';
        saveSubjectData(document.getElementById('studentName').value, section, lapso, subjectName, lap1, lap2, lap3, definitive);
    });

    // Calcular promedios numéricos
    const numericAverage = numericTotalSubjects > 0 ? (numericTotalSum / numericTotalSubjects).toFixed(2) : '0.00';
    document.getElementById('studentAverage').textContent = numericAverage;
    document.getElementById('lapsoAverage').textContent = numericAverage;

    // Calcular promedio literal (solo de materias literales)
    const literalAverage = literalTotalSubjects > 0 ? (literalTotalSum / literalTotalSubjects) : 0;
    const literalGradeDisplay = literalTotalSubjects > 0 ? getLiteralGrade(literalAverage, true) : 'Sin calificación literal';
    document.getElementById('literalGrade').textContent = literalGradeDisplay;

    // Guardar datos
    const studentName = document.getElementById('studentName').value;
    const ci = document.querySelector('input[placeholder="C.I"]').value;
    saveStudentAverage(studentName, section, lapso, numericAverage, ci);
}

/**
 * Obtiene la calificación literal basada en el promedio.
 * @param {number} average El promedio del estudiante.
 * @returns {string} La calificación literal.
 */
function getLiteralGrade(average, showDescription = false) {
    const avg = parseFloat(average);
    if (avg >= 18 && avg <= 20) return showDescription ? 'A-Excelente' : 'A';
    if (avg >= 16 && avg < 18) return showDescription ? 'B-Bueno' : 'B';
    if (avg >= 13 && avg < 16) return showDescription ? 'C-Bien' : 'C';
    if (avg >= 10 && avg < 13) return showDescription ? 'D-Regular' : 'D';
    if (avg >= 1 && avg < 10) return showDescription ? 'E-Aplazado' : 'E';
    if (avg === 0 ) return showDescription? 'I-Inasistente' : 'I'; 
    return 'null';
}