const notas: number[] = [4.5, 2.8, 3.0, 1.5, 3.7, 2.0];

notas.forEach((nota, i) => {
  const estado = nota >= 3.0 ? "APROBADO" : "REPROBADO";
  console.log(`Estudiante ${i + 1}: ${nota} - ${estado}`);
});