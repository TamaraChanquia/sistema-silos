// Ingreso de datos

let cereal = prompt("Ingrese tipo de cereal soja o maiz");
let toneladas = Number(prompt("Ingrese cantidad de toneladas a almacenar"));
let precioTonelada = parseFloat(prompt("Ingrese precio por tonelada"));
let capacidadSilo = 1000; // Capacidad máxima del silo en toneladas
// validacion 
if (cereal !== "soja" && cereal !== "maiz") {
    console.log("Ingrese un cereal valido (soja o maiz)");
} else if (toneladas > capacidadSilo) {
    console.log("Supera la capacidad del silo");
}else {
    //calculos
    let dobleToneladas = toneladas *2;
    let kilos = toneladas * 1000;
    let precioSinIva = toneladas * precioTonelada;
    let precioConIva = precioSinIva * 1.21;

    if ( cereal === "soja"){ 

        if (cereal >= 30 && cereal <= 29)
        console.log("Es optimo");
     } 
    else if (cereal <=30)  {
        console.log("Esta por debajo del optimo");
    } 
    if (cereal === "maiz") {
        if (cereal >= 30 && cereal <= 29) {
            console.log("Es optimo");
        }
    }
    else if (cereal <=30)  {    
        console.log("Esta por debajo del optimo");

}


// Resultados
console.log("Cereal: " + cereal);
console.log("Toneladas: " + toneladas);
console.log("Precio por tonelada: " + precioTonelada);  
console.log("Doble toneladas: " + dobleToneladas);
console.log("Kilos: " + kilos);
console.log("Precio sin IVA: " + precioSinIva);
console.log("Precio con IVA: " + precioConIva);
}

