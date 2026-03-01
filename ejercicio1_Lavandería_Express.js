const prompt = require('prompt-sync')();
//Salome Ramirez Castellanos - Ejercicio 1 Lavanderia

let cantidaClientes = parseInt(prompt("Ingrese la cantidad de clientes por día:"));
let totalIngreso = 0;
let contadorDescuento = 0;

for (let i = 1; i <= cantidaClientes; i++) {
    let nombreCliente = prompt(`Nombre del cliente ${i}:`);
    let horasAlquiler = parseInt(prompt(`Horas de alquiler para ${nombreCliente}:`));
    let costoPorHora = 5000; 

    let costoTotal = horasAlquiler * costoPorHora;
    let descuento = 0;

    if (horasAlquiler > 12) {
        descuento = costoTotal * 0.30; 
        contadorDescuento++;
    }

    let totalPagar = costoTotal - descuento;
    totalIngreso += totalPagar;
    let mensajeDescuento = horasAlquiler > 12 ? "CON DESCUENTO" : "SIN DESCUENTO";
    console.log(`Cliente: ${nombreCliente} | Total: $${totalPagar} | Estado: ${mensajeDescuento}`);
}

console.log(`=== RESUMEN DEL DÍA ===`);
console.log(`Clientes atendidos: ${cantidaClientes}`);  
console.log(`Ingreso total: $${totalIngreso}`);
console.log(`Clientes con descuento: ${contadorDescuento}`);