interface Vehiculo {
  readonly placa: string;
  marca: string;
  modelo: string;
  año: number;
  kilometraje: number;
  disponible: boolean;
}

const vehiculo1: Vehiculo = {
  placa: "ABC-123",
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  kilometraje: 45000,
  disponible: true,
};

const vehiculo2: Vehiculo = {
  placa: "XYZ-456",
  marca: "Chevrolet",
  modelo: "Spark",
  año: 2018,
  kilometraje: 80000,
  disponible: false,
};

const vehiculo3: Vehiculo = {
  placa: "DEF-789",
  marca: "Mazda",
  modelo: "CX-5",
  año: 2022,
  kilometraje: 12000,
  disponible: true,
};

const vehiculos: Vehiculo[] = [vehiculo1, vehiculo2, vehiculo3];

vehiculos.forEach((v) => {
  const estado = v.disponible ? "✅ Disponible" : "❌ No disponible";
  console.log(
    `[${v.placa}] ${v.marca} ${v.modelo} (${v.año}) | ${v.kilometraje} km | ${estado}`
  );
});