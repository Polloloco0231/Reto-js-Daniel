const tareas = [
{ descripcion: "Lavar los platos", tipo: "simple" },
{ descripcion: "Hacer el proyecto", tipo: "importante" },
{ descripcion: "Estudiar para el examen final", tipo: "critica" }
];

function ejecutarTarea(tarea, callback) {
let tiempo = 0;

if (tarea.tipo === "simple") {
    tiempo = 1000;
} else if (tarea.tipo === "importante") {
    tiempo = 2000;
} else if (tarea.tipo === "critica") {
    tiempo = 3000;
}

setTimeout(() => {
    console.log(`Tarea completada: ${tarea.descripcion}`);
    callback();
}, tiempo);
}

function registroFinal() {
console.log("Todas las tareas han sido registradas exitosamente.");
}

let tareasCompletadas = 0;

tareas.forEach((tarea) => {
ejecutarTarea(tarea, () => {
    tareasCompletadas++;

    if (tareasCompletadas === tareas.length) {
    registroFinal();
    }
});
});