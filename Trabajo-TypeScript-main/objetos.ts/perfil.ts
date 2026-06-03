type Perfil = {
  nombre: string;
  profesion: string;
  experiencia: number;
  habilidades: string[];
};

const perfil: Perfil = { nombre: "Ana", profesion: "Desarrolladora", experiencia: 5, habilidades: ["TypeScript", "React", "Node"] };

const perfilClonado = { ...perfil, nombre: "Luis", experiencia: 3 };

console.log(perfil);
console.log(perfilClonado);
console.log(Object.keys(perfil));