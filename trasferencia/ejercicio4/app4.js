import ls from 'prompt-sync';
const consola = ls();

console.log("-----CAJERO AUTOMATICO-----");
console.log("    1. consultar saldo     ");
console.log("    2. retirar dinero      ");
console.log("    3. depositar dinero    ");
console.log("    1. salir               ");

let option = parseInt(consola("ingrese la opcion que necesita: "))

switch (option) {
    case 1:
        console.log("1. consultar saldo");
        break
    case 2:
        console.log("2. retirar saldo");
        break
    case 3: 
        console.log("3. depositar dinero");
        break
    case 4: 
        console.log("4. salir");
        break
    default:
        console.log("no se reconoce la opción");
        break
}

//rta: si el usuario dijita un opcion que no corresponde se ejecuta automaticamente el default como error.