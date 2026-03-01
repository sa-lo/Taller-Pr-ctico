const prompt = require('prompt-sync')();
let cantidadPersonas = parseInt(prompt("Ingrese la cantidad de personas para registrar:"));
const SalarioMinimo = 1300000;
let presupuestoTotal = 0;
let cont60_80 = 0;
let contMayores80 = 0;
let contNoAplica = 0;

for (let i=1; i <= cantidadPersonas; i++) {
    let nombre = prompt(`Nombre de la persona ${i}:`);
    let edad = parseInt(prompt(`Edad de ${nombre}:`));
    let subsidio = 0;
    let porcentajeSubsidio = 0;

    if (edad >= 60 && edad <= 80) {
        porcentajeSubsidio = 12;
        subsidio = SalarioMinimo * 0.12;
        cont60_80++;
    } else if (edad > 80) {
        porcentajeSubsidio = 15;
        subsidio = SalarioMinimo * 0.15;
        contMayores80++;
    } else {
        contNoAplica++;
    }

    presupuestoTotal += subsidio;
    let categoria = edad >= 60 ? (edad <= 80 ? "Adulto Mayor Senior" : "Adulto Mayor") : "No Aplica";

    console.log(`Persona: ${i} | Nombre: ${nombre} | Edad: ${edad} | Categoría: ${categoria}`);
    if (subsidio > 0) console.log(`Subsidio otorgado: (${porcentajeSubsidio}%) : ${subsidio}`);
    else console.log("Estado: No aplica para el programa.");
}

console.log(`=== RESUMEN DE LA ALCALDÍA ===`);
console.log(`Total personas: ${cantidadPersonas}`);
console.log(`Personas entre 60 y 80 años: ${cont60_80}`);
console.log(`Personas mayores de 80 años: ${contMayores80}`);
console.log(`Personas que no aplican: ${contNoAplica}`);
console.log(`Presupuesto total requerido para subsidios: $${presupuestoTotal}`);