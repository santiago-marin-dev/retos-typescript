const notas: number[] = [3.5, 4.0, 2.8, 4.5, 3.9, 2.5, 4.8, 3.2, 4.1, 3.7];

const suma = notas.reduce((acc, n) => acc + n, 0);
const promedio = suma / notas.length;

console.log("Suma:", suma.toFixed(2));
console.log("Promedio:", promedio.toFixed(2));