const empleados = [
  { nombre: "Ana", cargo: "Desarrolladora", salario: 3500000 },
  { nombre: "Luis", cargo: "Diseñador", salario: 2800000 },
  { nombre: "María", cargo: "Gerente", salario: 5000000 },
];

const tarjetas = empleados.map((e) => `👤 ${e.nombre} - ${e.cargo} - $${e.salario.toLocaleString()}`);

tarjetas.forEach((t) => console.log(t));