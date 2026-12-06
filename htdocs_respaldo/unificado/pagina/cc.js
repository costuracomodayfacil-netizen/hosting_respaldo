// Asignamos la acción al botón cuando el usuario haga clic
document.getElementById("btnResolver").addEventListener("click", function() {
    
    // 1. Captura de datos desde el HTML
    var valorNum1 = document.getElementById("num1").value;
    var valorNum2 = document.getElementById("num2").value;
    var valorNum3 = document.getElementById("num3").value;
    
    // Obtenemos el contenedor donde se imprimirá la respuesta
    var contenedor = document.getElementById("resultado");

    // 2. Validación: Usamos la clase error-mensaje sin estilos en línea
    if (valorNum1 === "" || valorNum2 === "" || valorNum3 === "") {
        contenedor.innerHTML = "<p class='error-mensaje'>Por favor, rellena todos los campos numéricos para calcular.</p>";
        return; 
    }

    // 3. Conversión explícita a números reales
    var a = Number(valorNum1);
    var c = Number(valorNum2);
    var d = Number(valorNum3);
    
    // 4. Lógica matemática para resolver la ecuación ax = cx + d
    if (a === c) {
        if (d === 0) {
            contenedor.innerHTML = "<p class='alerta-mensaje'>La ecuación tiene infinitas soluciones.</p>";
        } else {
            contenedor.innerHTML = "<p class='error-mensaje'>La ecuación no tiene solución (Incongruencia matemática).</p>";
        }
    } else {
        // Cálculo del resultado final
        var x = d / (a - c);
        var restaCoeficientes = a - c;

        // 5. Inyección limpia del resultado usando únicamente clases CSS
        contenedor.innerHTML = 
            "<hr>" +
            "<h3>Ecuación Planteada:</h3>" +
            "<p class='ecuacion-planteada'>" + a + "x = " + c + "x + (" + d + ")</p>" +
            "<h3>Resolución Paso a Paso:</h3>" +
            "<p>1. Transponemos términos con x a la izquierda: <strong>" + a + "x - " + c + "x = " + d + "</strong></p>" +
            "<p>2. Reducimos términos semejantes: <strong>(" + restaCoeficientes + ")x = " + d + "</strong></p>" +
            "<p>3. Despejamos x: <strong>x = " + d + " / " + restaCoeficientes + "</strong></p>" +
            "<h3>Resultado Final:</h3>" +
            "<p class='resultado-final'><strong>x = " + x + "</strong></p>";
    }
});