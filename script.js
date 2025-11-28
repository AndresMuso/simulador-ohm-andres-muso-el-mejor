// =========================================================
// FUNCIÓN PRINCIPAL DE CÁLCULO
// =========================================================

function calculate() {
    // 1. Obtener los valores de los campos de entrada
    // Usamos parseFloat() para convertir el texto (string) de los inputs a números
    const V_input = document.getElementById('voltage').value;
    const I_input = document.getElementById('current').value;
    const R_input = document.getElementById('resistance').value;

    // Convertir a número (o NaN si está vacío)
    let V = parseFloat(V_input);
    let I = parseFloat(I_input);
    let R = parseFloat(R_input);

    // Contar cuántos valores válidos se ingresaron
    let count = 0;
    if (!isNaN(V)) count++;
    if (!isNaN(I)) count++;
    if (!isNaN(R)) count++;

    // 2. Elementos de Salida (Resultados)
    const missingResult = document.getElementById('missing-variable-result');
    const powerResult = document.getElementById('power-result');

    // =========================================================
    // 3. LÓGICA DE VALIDACIÓN Y CÁLCULO
    // =========================================================

    if (count !== 2) {
        // Validación: El usuario DEBE ingresar exactamente 2 valores
        missingResult.textContent = '❌ Error: Por favor, ingrese exactamente dos valores.';
        powerResult.textContent = '*Potencia Disipada (P):*';
        return; // Detiene la ejecución de la función
    }

    // ---------------------------------------------------------
    // Caso 1: Falta Voltaje (V)
    // ---------------------------------------------------------
    if (isNaN(V)) {
        V = I * R;
        missingResult.textContent = `✅ Variable Faltante: Voltaje (V) = ${V.toFixed(2)} Voltios`;
    } 
    // ---------------------------------------------------------
    // Caso 2: Falta Intensidad (I)
    // ---------------------------------------------------------
    else if (isNaN(I)) {
        I = V / R;
        missingResult.textContent = `✅ Variable Faltante: Intensidad (I) = ${I.toFixed(2)} Amperios`;
    } 
    // ---------------------------------------------------------
    // Caso 3: Falta Resistencia (R)
    // ---------------------------------------------------------
    else if (isNaN(R)) {
        R = V / I;
        missingResult.textContent = `✅ Variable Faltante: Resistencia (R) = ${R.toFixed(2)} Ohmios`;
    }

    // ---------------------------------------------------------
    // Cálculo de la Potencia (P)
    // ---------------------------------------------------------
    const P = V * I;
    powerResult.textContent = `⚡ Potencia Disipada (P): ${P.toFixed(2)} Vatios`;
}

// =========================================================
// FUNCIÓN PARA LIMPIAR TODOS LOS CAMPOS Y RESULTADOS
// =========================================================
function clearAll() {
    // 1. Limpiar los campos de entrada (V, I, R)
    document.getElementById('voltage').value = '';
    document.getElementById('current').value = '';
    document.getElementById('resistance').value = '';

    // 2. Limpiar los textos de la sección de resultados
    document.getElementById('missing-variable-result').textContent = '*Variable Faltante:*';
    document.getElementById('power-result').textContent = '*Potencia Disipada (P):*';
}