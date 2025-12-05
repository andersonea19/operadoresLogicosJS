import ls from 'prompt-sync';
const consola = ls();

let usuario = consola("ingrese su nombre de usuario: ");
let psw = parseInt(consola("ingrese su contraseña: "));

if (usuario === "admin" && psw === 1234) {
    console.log("accceso permitido");
} else {
    console.log("acceso denegado");
}


//rta: se usa el operador and para que ambas variables tengan que cumplirse (ambas deben ser true or false)