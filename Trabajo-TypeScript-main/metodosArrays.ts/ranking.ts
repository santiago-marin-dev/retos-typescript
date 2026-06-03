const jugadores = [
  { nombre: "Pedro", puntaje: 850 },
  { nombre: "Laura", puntaje: 1200 },
  { nombre: "Diego", puntaje: 970 },
  { nombre: "Valeria", puntaje: 1500 },
  { nombre: "Tomás", puntaje: 640 },
];

const ordenado = [...jugadores].sort((a, b) => b.puntaje - a.puntaje);

ordenado.slice(0, 3).forEach((j, i) => {
  console.log(`🏆 ${i + 1}. ${j.nombre} - ${j.puntaje}`);
});

console.log(ordenado.map((j) => j.nombre).join(", "));