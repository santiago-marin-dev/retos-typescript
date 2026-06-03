const contrasenas: string[] = ["admin123", "segura99", "abc", "typescript2024", "admin"];

const todasSeguras = contrasenas.every((c) => c.length >= 8);
const algunaEsAdmin = contrasenas.some((c) => c.includes("admin"));

console.log("Todas tienen 8+ caracteres:", todasSeguras);
console.log("Alguna contiene 'admin':", algunaEsAdmin);