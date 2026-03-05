//Ejercicio 1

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
    this.pedirNota();
  }

  pedirNota(): void {
    this.rl.question("Ingrese la nota del estudiante: ", (respuesta: string) => {
      const nota = Number(respuesta);
      this.evaluarNota(nota);
      this.cerrar();
    });
  }

  evaluarNota(nota: number): void {
    if (nota >= 9 && nota <= 10) {
      console.log("Su nota es excelente");
    } else if (nota >= 7 && nota < 9) {
      console.log("Su nota es buena");
    } else if (nota >= 6 && nota < 7) {
      console.log("Su nota es regular");
    } else {
      console.log("Esta reprobado");
    }
  }

  cerrar(): void {
    this.rl.close();
  }
}

const app = new Programa();
app.iniciar();

