import ls from 'prompt-sync';
const consola = ls();

//programa acerca de la temperatura de una ciudad

let tmp = parseFloat(consola("ingrese la temperatura (C°) de la ciudad: "));

if (tmp >= 30) {
    console.log("esta haciendo calor");
} else {
    console.log("esta haciendo un clima agradable");
}