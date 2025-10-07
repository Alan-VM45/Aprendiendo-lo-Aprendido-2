import * as readline from "readline";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
export function preguntar(pregunta) {
    return new Promise((resolve) => {
        rl.question(pregunta, (respuesta) => resolve(respuesta));
    });
}
export function limpiarConsola() {
    console.clear();
}
export function pausar() {
    return new Promise((resolve) => {
        rl.question("\nPresiona Enter para continuar...", () => resolve());
    });
}
