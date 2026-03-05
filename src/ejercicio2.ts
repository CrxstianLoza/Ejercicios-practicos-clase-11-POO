
//Ejercicio 2

import * as readline from "readline";

class Programa {
    private rl: readline.Interface;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    iniciar(): void {
        this.pedirDatos();
    }

    pedirDatos(): void {
        this.rl.question("Ingrese usuario: ", (usuario: string) => {

            this.rl.question("Ingrese contraseña: ", (password: string) => {

                this.validarLogin(usuario, password);

            });

        });
    }

    validarLogin(usuario: string, password: string): void {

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

    cerrar(): void {
        this.rl.close();
    }

}

const app = new Programa();
app.iniciar();