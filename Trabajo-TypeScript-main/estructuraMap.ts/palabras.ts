const frase = "el gato y el perro y el gato";
const contador = new Map<string, number>();

frase.split(" ").forEach((palabra) => {
  contador.set(palabra, (contador.get(palabra) ?? 0) + 1);
});

contador.forEach((frecuencia, palabra) => {
  console.log(`${palabra}: ${frecuencia}`);
});