import ls from 'prompt-sync';
const consola = ls();

let rol = consola("estudiante o cliente? ").toLowerCase();
let edad = parseInt(consola("ingrese su edad: "));
let valor = parseFloat(0);

if (rol == "estudiante" && edad < 12) {
    valor = 5000*(1-0.20);
    console.log("el valor de la boleta con el descuento es de: "+valor);
} else if (rol == "estudiante" && edad >= 12 && edad <= 18) {
    valor = 8000*(1-0.20);
    console.log("el valor de la boleta con el descuento es de: "+valor);
} else if (rol == "estudiante" && edad > 18) {
    valor = 10000*(1-0.20);
    console.log("el valor de la boleta con el descuento es de: "+valor);
} else {
    if (edad < 12) {
        valor = 5000;
    } else if (edad >= 12 && edad <= 18) {
        valor = 8000;
    } else if (edad > 18) {
        valor = 10000;
    }
    console.log("el valor de la boleta es: "+valor);
}

//rta: se pueden utilizar ambas condiciones, solo que con una es mas larga que la otra.