class Estudiante {
  readonly codigo: string;
  public nombre: string;
  private notas: number[] = [];

  constructor(codigo: string, nombre: string) {
    this.codigo = codigo;
    this.nombre = nombre;
  }

  agregarNota(n: number): void { this.notas.push(n); }
  promedio(): number { return this.notas.reduce((acc, n) => acc + n, 0) / this.notas.length; }
  aprobado(): boolean { return this.promedio() >= 3.0; }
}

const e = new Estudiante("EST-01", "Ana");
[3.5, 4.0, 2.8, 4.5, 3.9].forEach((n) => e.agregarNota(n));

console.log(`${e.nombre} - Promedio: ${e.promedio().toFixed(2)} - ${e.aprobado() ? "Aprobado" : "Reprobado"}`);