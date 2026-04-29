// Ingreso de datos

let cereal = prompt("Ingrese tipo de cereal soja o maiz".toLowerCase ());
let toneladas = Number(prompt("Ingrese cantidad de toneladas a almacenar"));
let precioTonelada = parseFloat(prompt("Ingrese precio por tonelada"));
let capacidadSilo = 1000; // Capacidad máxima del silo en toneladas
// validacion 
if (cereal !== "soja" && cereal !== "maiz") {
    alert("Ingrese un cereal valido (soja o maiz)");
} else if (toneladas > capacidadSilo) {
    alert("Supera la capacidad del silo");
}else {
    //calculos
    let dobleToneladas = toneladas *2;
    let kilos = toneladas * 1000;
    let precioSinIva = toneladas * precioTonelada;
    let precioConIva = precioSinIva * 1.21;


    // evaluacion para soja
    if ( cereal === "soja"){ 

        if (toneladas >= 30)
        alert("Es optimo");
     } else if (toneladas <=30)  {
        alert("Esta por debajo del optimo");
    } 

    // evaluacion para maiz
    if (cereal === "maiz") {
        if (toneladas >= 30 && toneladas <= 29) {
            alert("Es optimo");
        }
    }
    else if (toneladas <=30)  {    
        alert("Esta por debajo del optimo");

}

    alert(
    " Resultados\n" +
    `Cereal: ${ cereal}\n\n` +
    `Toneladas: ${ toneladas}\n\n` +
    `Precio por tonelada: ${ precioTonelada}\n\n` +
    `Doble toneladas: ${ dobleToneladas}\n\n` + 
    `Kilos: ${ kilos}\n\n` +
    `Precio sin IVA: ${ precioSinIva}\n\n` +
    `Precio con IVA: ${ precioConIva}\n\n`

    );

}

