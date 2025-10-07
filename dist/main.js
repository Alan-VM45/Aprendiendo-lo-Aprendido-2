import { preguntar, limpiarConsola, pausar } from "./utils";
import { Estado } from "./types";
let tareas = [];
// 🧱 Editar tarea
async function editarTarea(indice) {
    limpiarConsola();
    let t = tareas[indice];
    console.log("=== Editor de Tareas ===\n");
    console.log(`Editando: ${t.titulo}\n`);
    const nuevoTitulo = await preguntar(`Nuevo título (${t.titulo}): `);
    const nuevaDescripcion = await preguntar(`Nueva descripción (${t.descripcion}): `);
    const nuevoEstado = await preguntar(`Nuevo estado (${t.estado}): `);
    const nuevaDificultad = await preguntar(`Nueva dificultad (${t.dificultad}): `);
    const nuevoVencimiento = await preguntar(`Nueva fecha de vencimiento (${t.vencimiento}): `);
    if (nuevoTitulo)
        t.titulo = nuevoTitulo;
    if (nuevaDescripcion)
        t.descripcion = nuevaDescripcion;
    if (nuevoEstado)
        t.estado = formatearEstado(nuevoEstado);
    if (nuevaDificultad)
        t.dificultad = nuevaDificultad;
    if (nuevoVencimiento)
        t.vencimiento = nuevoVencimiento;
    console.log("\n✅ Tarea actualizada con éxito!");
    await pausar();
}
// 👁️ Ver detalle de tarea
async function verDetalleTarea(indice) {
    limpiarConsola();
    const t = tareas[indice];
    console.log("=== Detalle de la Tarea ===\n");
    console.log(`Título: ${t.titulo}`);
    console.log(`Descripción: ${t.descripcion}`);
    console.log(`Estado: ${t.estado}`);
    console.log(`Dificultad: ${t.dificultad}`);
    console.log(`Vencimiento: ${t.vencimiento}`);
    console.log(`Creada el: ${t.fechaCreacion}`);
    const opcion = await preguntar("\nPresiona [E] para editar o [0] para volver: ");
    if (opcion.toUpperCase() === "E") {
        await editarTarea(indice);
    }
}
// 📋 Ver todas las tareas
async function todasLasTareas() {
    limpiarConsola();
    console.log("=== Todas las Tareas ===\n");
    if (tareas.length === 0) {
        console.log("No hay tareas cargadas...");
    }
    else {
        tareas.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));
        const eleccion = parseInt(await preguntar("\nIngrese el número de la tarea o 0 para volver: "));
        if (!isNaN(eleccion) && eleccion > 0 && eleccion <= tareas.length) {
            await verDetalleTarea(eleccion - 1);
        }
    }
}
async function verPorEstado(estado, titulo) {
    limpiarConsola();
    console.log(`=== Tareas ${titulo} ===\n`);
    const filtradas = tareas.filter((t) => t.estado === estado);
    if (filtradas.length === 0) {
        console.log(`No hay tareas ${titulo.toLowerCase()}...`);
    }
    else {
        filtradas.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));
        const eleccion = parseInt(await preguntar("\nIngrese el número de la tarea o 0 para volver: "));
        if (!isNaN(eleccion) && eleccion > 0 && eleccion <= filtradas.length) {
            const indice = tareas.findIndex((t) => t.titulo === filtradas[eleccion - 1].titulo);
            await verDetalleTarea(indice);
        }
    }
}
// 📂 Menú de ver tareas
async function verTareas() {
    let opc;
    do {
        limpiarConsola();
        console.log("¿Qué tareas querés ver?\n");
        console.log("[1] Todas");
        console.log("[2] Pendientes");
        console.log("[3] En curso");
        console.log("[4] Terminadas");
        console.log("[5] Canceladas");
        console.log("[6] Volver\n");
        opc = await preguntar("> ");
        switch (opc) {
            case "1":
                await todasLasTareas();
                break;
            case "2":
                await verPorEstado(Estado.Pendiente, "Pendientes");
                break;
            case "3":
                await verPorEstado(Estado.EnCurso, "En Curso");
                break;
            case "4":
                await verPorEstado(Estado.Terminada, "Terminadas");
                break;
            case "5":
                await verPorEstado(Estado.Cancelada, "Canceladas");
                break;
            case "6":
                break;
            default:
                console.log("Opción inválida...");
                await pausar();
                break;
        }
    } while (opc !== "6");
}
// 🔎 Buscar tarea
async function buscarTarea() {
    limpiarConsola();
    console.log("=== Buscador de Tareas ===\n");
    const palabra = (await preguntar("Ingrese el título: ")).toLowerCase();
    const coincidencias = tareas.filter((t) => t.titulo.toLowerCase().includes(palabra));
    if (coincidencias.length === 0) {
        console.log("No se encontró ninguna tarea...");
    }
    else {
        coincidencias.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));
        const eleccion = parseInt(await preguntar("\nIngrese el número o 0 para volver: "));
        if (!isNaN(eleccion) && eleccion > 0 && eleccion <= coincidencias.length) {
            const indice = tareas.findIndex((t) => t.titulo === coincidencias[eleccion - 1].titulo);
            await verDetalleTarea(indice);
        }
    }
    await pausar();
}
// ➕ Agregar tarea
async function agregarTarea() {
    limpiarConsola();
    console.log("=== Crear nueva tarea ===\n");
    const titulo = await preguntar("Título: ");
    const descripcion = await preguntar("Descripción: ");
    const estado = await preguntar("Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ");
    const dificultad = await preguntar("Dificultad (1/2/3): ");
    const vencimiento = await preguntar("Vencimiento: ");
    const nuevaTarea = {
        titulo,
        descripcion,
        estado: formatearEstado(estado),
        dificultad: dificultad,
        vencimiento,
        fechaCreacion: new Date().toLocaleString(),
    };
    tareas.push(nuevaTarea);
    console.log("\n✅ Tarea guardada!");
    await pausar();
}
function formatearEstado(estado) {
    switch (estado.trim().toLowerCase()) {
        case "p":
        case "pendiente":
            return Estado.Pendiente;
        case "e":
        case "en curso":
            return Estado.EnCurso;
        case "t":
        case "terminada":
            return Estado.Terminada;
        case "c":
        case "cancelada":
            return Estado.Cancelada;
        default:
            return Estado.Pendiente;
    }
}
async function main() {
    let opcion;
    do {
        limpiarConsola();
        console.log("=== Sistema de Tareas ===\n");
        console.log("[1] Ver mis tareas");
        console.log("[2] Buscar tarea");
        console.log("[3] Agregar tarea");
        console.log("[4] Salir\n");
        opcion = await preguntar("> ");
        switch (opcion) {
            case "1":
                await verTareas();
                break;
            case "2":
                await buscarTarea();
                break;
            case "3":
                await agregarTarea();
                break;
            case "4":
                console.log("\n👋 Saliendo...");
                break;
            default:
                console.log("Opción inválida...");
                await pausar();
                break;
        }
    } while (opcion !== "4");
}
main();
