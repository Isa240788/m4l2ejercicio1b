document.getElementById("form1").addEventListener("submit", function (e) {
    e.preventDefault();

    // Declarar variables primero
    let r = Number(document.getElementById("num").value);
    let resultado;

    // Validación
    if (r <= 0 || isNaN(r)) {
        alert("Ingresa un radio válido");
    } else {
        // Cálculo del área
        resultado = Math.PI * r ** 2;

        // Mostrar resultado
        document.getElementById("sum").textContent =
            `Área del círculo: ${resultado.toFixed(2)}`;
    }
});