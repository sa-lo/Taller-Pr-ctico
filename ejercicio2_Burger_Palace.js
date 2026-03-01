const prompt = require('prompt-sync')();
let totalCuenta = 0;
let totalCombos = 0;
let c1 = 0;
let c2 = 0;
let c3 = 0;
let opcion = 0;

do {
    opcion = parseInt(prompt("=== BURGER PALACE ===\n1. Clásica ($15.000)\n2. Doble Poder ($22.000)\n3. Mega Fest ($35.000)\n4. Finalizar pedido\nSeleccione:"));
    
    if (opcion >= 1 && opcion <= 3) {
        let cantidad = parseInt(prompt("Ingrese cuentos combos desea ordenar: "));
        let precio = 0;
        if (opcion === 1) {
            precio = 15000;
            c1 += cantidad;
        } else if (opcion === 2) {
            precio = 22000;
            c2 += cantidad;
        } else if (opcion === 3) {
            precio = 35000;
            c3 += cantidad;
        }
        let subtotal = precio * cantidad; 
        totalCuenta += subtotal;
        totalCombos += cantidad;
        console.log(`Añadido: ${cantidad} combo(s). Subtotal: $${subtotal}. Total acumulado: $${totalCuenta}`); 
    } else if (opcion !== 4) {
        alert("opción no válida, por favor seleccione una opción del menú.");
    }
} while (opcion !== 4);

console.log(`=== RESUMEN DEL PEDIDO ===`);
console.log(`Total combos ordenados: ${totalCombos}`);
console.log(`Total a pagar: $${totalCuenta}`);
console.log(`Combos Clásica: ${c1}`);
console.log(`Combos Doble Poder: ${c2}`);
console.log(`Combos Mega Fest: ${c3}`);
