const ventas = [
  { id: 1, vendedor: "Ana", monto: 500000, region: "Norte" },
  { id: 2, vendedor: "Luis", monto: 320000, region: "Sur" },
  { id: 3, vendedor: "Ana", monto: 780000, region: "Centro" },
  { id: 4, vendedor: "María", monto: 150000, region: "Norte" },
  { id: 5, vendedor: "Luis", monto: 430000, region: "Sur" },
  { id: 6, vendedor: "Carlos", monto: 620000, region: "Centro" },
];

const mayorVenta = ventas.reduce((max, v) => v.monto > max.monto ? v : max);

const totalPorRegion = ventas.reduce((acc, v) => {
  acc[v.region] = (acc[v.region] ?? 0) + v.monto;
  return acc;
}, {} as Record<string, number>);

const vendedoresUnicos = [...new Set(ventas.map((v) => v.vendedor))];

console.log("Mayor venta:", mayorVenta);
console.log("Total por región:", totalPorRegion);
console.log("Vendedores únicos:", vendedoresUnicos);