const prompt = require('prompt-sync')(); 
//Salome Ramirez Castellanos - Ejercicio 5 BiblioTech

let numeroUsuarios = parseInt(prompt("Ingrese la cantidad de usuarios a registrar:"));
let totalMultasRecaudadas = 0;
let totalLibrosGlobal = 0;
let librosPuntuales = 0;
let librosAtrasados = 0;

for (let i = 1; i <= numeroUsuarios; i++) {
    let nombreUsuario = prompt(`Nombre del usuario ${i}:`);
    let cantidadLibros = 0;

    while (true) {
        cantidadLibros = parseInt(prompt(`Cantidad de libros que ${nombreUsuario} desea devolver (máximo 3):`));
        if (cantidadLibros <= 3) break;
        console.log("¡Error! Máximo 3 libros por usuario. Intente de nuevo.");
    }

    let multaUsuario = 0;
    console.log (`Usuario: ${nombreUsuario} | Libros a devolver: ${cantidadLibros}`);

    for (let j = 1; j <= cantidadLibros; j++) {
        let días = parseInt(prompt(`Días que tuvo el libro ${j} de ${nombreUsuario}:`));
        let díaRetraso = días > 7 ? días - 7 : 0;
        let multaLibro = 0;

        if (díaRetraso === 0){
            librosPuntuales++;
        } else {
            librosAtrasados++;
            if (díaRetraso <= 15) {
                multaLibro = díaRetraso * 1500;
        } else {
                multaLibro = (díaRetraso * 1500) + 10000;
        }
    } multaUsuario += multaLibro;
        console.log(`Libro ${j}: Días de retraso: ${díaRetraso} |- Multa: $${multaLibro}`);
    
    }  
    let estado = multaUsuario > 0 ? "CON RETRASO" : "PUNTUAL";
    console.log(`Multa total para ${nombreUsuario}: $${multaUsuario} |- Estado: ${estado}`);
    totalMultasRecaudadas += multaUsuario;
    totalLibrosGlobal += cantidadLibros;
  }

  console.log(`=== RESUMEN DE LA BIBLIOTECA ===`);
  console.log(`Total usuarios registrados: ${numeroUsuarios}`);
  console.log(`Total libros devueltos: ${totalLibrosGlobal}`);
  console.log(`Libros devueltos puntualmente: ${librosPuntuales}`);
  console.log(`Libros devueltos con retraso: ${librosAtrasados}`);
  console.log(`Total multas recaudadas: $${totalMultasRecaudadas}`);