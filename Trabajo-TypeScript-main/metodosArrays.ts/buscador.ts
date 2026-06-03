const empleados = [
  { id: 1, nombre: "Ana", cargo: "Desarrolladora" },
  { id: 3, nombre: "Luis", cargo: "Gerente" },
  { id: 5, nombre: "María", cargo: "Diseñadora" },
  { id: 7, nombre: "Carlos", cargo: "Gerente" },
  { id: 9, nombre: "Sofía", cargo: "Analista" },
];

const empleado = empleados.find((e) => e.id === 5);
const posicion = empleados.findIndex((e) => e.id === 5);
const hayGerente = empleados.some((e) => e.cargo === "Gerente");

console.log("Empleado con id 5:", empleado);
console.log("Posición:", posicion);
console.log("Hay algún Gerente:", hayGerente);