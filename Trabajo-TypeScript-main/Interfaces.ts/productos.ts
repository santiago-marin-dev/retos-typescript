interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descuento?: number;
  descripcion?: string;
}

const producto1: Producto = {
  id: 1,
  nombre: "Audífonos Bluetooth",
  precio: 150000,
  descuento: 20,
  descripcion: "Audífonos inalámbricos con cancelación de ruido.",
};

const producto2: Producto = {
  id: 2,
  nombre: "Cable USB-C",
  precio: 25000,
};

const productos: Producto[] = [producto1, producto2];

productos.forEach((p) => {
  const precioFinal = p.descuento
    ? p.precio - (p.precio * p.descuento) / 100
    : p.precio;

  console.log(`--- ${p.nombre} ---`);
  if (p.descripcion) console.log(`Descripción: ${p.descripcion}`);
  console.log(`Precio original: $${p.precio.toLocaleString()}`);
  if (p.descuento) console.log(`Descuento: ${p.descuento}%`);
  console.log(`Precio final: $${precioFinal.toLocaleString()}`);
});