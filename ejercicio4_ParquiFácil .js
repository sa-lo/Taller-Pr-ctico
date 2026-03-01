const prompt = require('prompt-sync')();
let continuar = true;
let contMotos = 0;
let contCarros = 0;
let contCamionetas = 0;
let ingresoTotal = 0;
let sumaHoras = 0;

while (continuar) {
    let menu = parseInt(prompt("=== PARQUEADERO ===\n1. Ingresar vehículo\n2. Salir\nSeleccione:"));

    if (menu === 1) {
        let tipoVehiculo = parseInt(prompt("Tipo de vehículo:\n1. Moto ($2K)\n2. Carro(4K)\n3. Camioneta($6K)\nSeleccione:"));
        let horasEstacionado = parseInt(prompt("Horas estacionado:"));
        let tarifaHora = 0;
        let nombreTipo = "";

        if (tipoVehiculo === 1) {
            tarifaHora = 2000;
            nombreTipo = "Moto";
            contMotos++;
        } else if (tipoVehiculo === 2) {
            tarifaHora = 4000;
            nombreTipo = "Carro";
            contCarros++;
        } else if (tipoVehiculo === 3) {
            tarifaHora = 6000;
            nombreTipo = "Camioneta";
            contCamionetas++;
        }
        else { alert("Tipo de vehículo no válido."); continue; }

        let costoTotal = tarifaHora * horasEstacionado;
        let descuento = horasEstacionado > 8 ? costoTotal * 0.20 : 0;
        let totalPagar = costoTotal - descuento;

        ingresoTotal += totalPagar;
        sumaHoras += horasEstacionado;

        let tipoTarifa = horasEstacionado > 8 ? "Tarifa Día Completo (20% descuento)" : "Tarifa Por Horas";

        console.log(`REGISTRO:Vehículo: ${nombreTipo} | Horas: ${horasEstacionado} | Costo: $${totalPagar} | Tipo de tarifa: ${tipoTarifa}`);
    } else {
        continuar = false;
    }
}

let totalVehiculos = contMotos + contCarros + contCamionetas;
console.log(`=== RESUMEN DEL PARQUEADERO ===`);
console.log(`Total vehículos registrados: ${totalVehiculos}`);
console.log(`Motos: ${contMotos}`);
console.log(`Carros: ${contCarros}`);
console.log(`Camionetas: ${contCamionetas}`);
console.log(`Ingreso total: $${ingresoTotal}`);
console.log(`Horas totales estacionadas: ${(sumaHoras / totalVehiculos).toFixed(1)} horas por vehículo en promedio.`);