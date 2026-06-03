const agenda = new Map<string, string>();

agenda.set("Ana", "311-111-1111");
agenda.set("Luis", "322-222-2222");
agenda.set("María", "333-333-3333");
agenda.set("Carlos", "344-444-4444");
agenda.set("Sofía", "355-555-5555");

console.log(agenda.get("Ana"));
console.log(agenda.get("Carlos"));

agenda.delete("Luis");

agenda.forEach((telefono, nombre) => {
  console.log(`${nombre}: ${telefono}`);
});