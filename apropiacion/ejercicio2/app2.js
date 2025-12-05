import ls from 'prompt-sync';
const consola = ls();

let vel = parseFloat(consola("ingrese la velocidad del auto: "));

if (vel < 30) {
    console.log("muy lento")
} else if (vel >= 30 && vel <= 60) {
    console.log("velocidad moderada")
} else if (vel >= 61 && vel <= 100) {
    console.log("rapido")
} else if (vel > 100) {
    console.log("muy rapido")
}