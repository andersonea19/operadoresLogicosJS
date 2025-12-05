import ls from 'prompt-sync';
const consola = ls();

let num = parseInt(consola("ingrese un numero entero: "));

if (num > 0){
    console.log("numero positivo");
} else if (num < 0) {
    console.log("numero negativo");
} else {
    console.log("numero es "+num);
} 

//rta: cambiaria a q si el reultado del modulo entre 2 es igual a 0, es par, e impar en caso contrario