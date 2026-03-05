"use strict";
//Ejercicio 1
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
        this.pedirNota();
    }
    pedirNota() {
        this.rl.question("Ingrese la nota del estudiante: ", (respuesta) => {
            const nota = Number(respuesta);
            this.evaluarNota(nota);
            this.cerrar();
        });
    }
    evaluarNota(nota) {
        if (nota >= 9 && nota <= 10) {
            console.log("Su nota es excelente");
        }
        else if (nota >= 7 && nota < 9) {
            console.log("Su nota es buena");
        }
        else if (nota >= 6 && nota < 7) {
            console.log("Su nota es regular");
        }
        else {
            console.log("Esta reprobado");
        }
    }
    cerrar() {
        this.rl.close();
    }
}
const app = new Programa();
app.iniciar();
//# sourceMappingURL=ejercicio1.js.map