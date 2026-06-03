class Producto {
  readonly id: number;
  public nombre: string;
  private precio: number;
  private stock: number;

  constructor(id: number, nombre: string, precio: number, stock: number) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  aumentarPrecio(porcentaje: number): void { this.precio += (this.precio * porcentaje) / 100; }
  reducirStock(cantidad: number): void { this.stock -= cantidad; }
  mostrarFicha(): void { console.log(`[${this.id}] ${this.nombre} - $${this.precio} - Stock: ${this.stock}`); }
}

const p = new Producto(1, "Audífonos", 150000, 20);
p.mostrarFicha();
p.aumentarPrecio(10);
p.reducirStock(3);
p.mostrarFicha();