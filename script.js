let celsius;

do {
  celsius = prompt("Ingresa la temperatura en grados Celsius:");

  // Convierte el valor a número
  celsius = Number(celsius);

  if (isNaN(celsius)) {
    alert("Error: Debes ingresar un valor numérico.");
  }

} while (isNaN(celsius));

// Conversión de temperaturas
let kelvin = celsius + 273.15;
let fahrenheit = (celsius * 9 / 5) + 32;

// Mostrar resultados
console.log(`Grados Kelvin: ${kelvin}`);
console.log(`Grados Fahrenheit: ${fahrenheit}`);


document.body.innerHTML = `
  <h2>Resultados</h2>
  <p>Grados Kelvin: ${kelvin}</p>
  <p>Grados Fahrenheit: ${fahrenheit}</p>
`;