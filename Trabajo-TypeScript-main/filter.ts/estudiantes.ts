const estudiantes = [
  { nombre: "Ana", promedio: 4.5, asistencia: 95 },
  { nombre: "Luis", promedio: 3.8, asistencia: 92 },
  { nombre: "María", promedio: 4.2, asistencia: 88 },
  { nombre: "Carlos", promedio: 4.0, asistencia: 97 },
  { nombre: "Sofía", promedio: 3.5, asistencia: 85 },
];

const destacados = estudiantes.filter((e) => e.promedio >= 4.0 && e.asistencia > 90);

console.log("Cantidad:", destacados.length);
console.log(destacados.map((e) => e.nombre).join(", "));