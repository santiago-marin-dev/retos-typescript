const carrito: string[] = [];

carrito.push("Camiseta", "Zapatos", "Gorra");
carrito.unshift("Chaqueta");
carrito.pop();
console.log(carrito.includes("Zapatos"));
console.log("Total de productos:", carrito.length);
console.log(carrito);