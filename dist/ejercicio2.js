"use strict";
//Ejercicio 2
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
class Programa {
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }
    iniciar() {
        this.pedirDatos();
    }
    pedirDatos() {
        this.rl.question("Ingrese usuario: ", (usuario) => {
            this.rl.question("Ingrese contraseña: ", (password) => {
                this.validarLogin(usuario, password);
            });
        });
    }
    validarLogin(usuario, password) {
        if (usuario === "admin" && password === "4321") {
            console.log("Login correcto");
            console.log("Rol: Administrador");
        }
        else if (usuario === "cliente" && password === "1234") {
            console.log("Login correcto");
            console.log("Rol: Cliente");
        }
        else if (usuario === "invitado" && password === "0000") {
            console.log("Login correcto");
            console.log("Rol: Invitado");
        }
        else {
            console.log("Usuario incorrecto o contraseña incorrecta");
        }
        this.cerrar();
    }
    cerrar() {
        this.rl.close();
    }
}
const app = new Programa();
app.iniciar();
//# sourceMappingURL=ejercicio2.js.map