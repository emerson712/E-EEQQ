
const pendientesDiv = document.getElementById("pendientes");
const realizadasDiv = document.getElementById("realizadas");
const pendientesCount = document.getElementById("pendientesCount");
const realizadasCount = document.getElementById("realizadasCount");

document.getElementById("miBoton").addEventListener("click", function() {
    const descripcion = prompt("Descripción:", "");
    if (descripcion === null || descripcion.trim() === "") {
        alert("No ingresaste una descripción.");
        return;
    }

    const prioridad = prompt("Prioridad (Alta, Media, Baja):", "");
    if (prioridad === null || prioridad.trim() === "") {
        alert("No ingresaste la prioridad.");
        return;
    }

    const tarea = document.createElement("div");
    tarea.textContent = `${descripcion} – Prioridad: ${prioridad}`;

    tarea.addEventListener("click", function moverARealizadas() {
        realizadasDiv.appendChild(tarea);
        actualizarContadores();

        tarea.removeEventListener("click", moverARealizadas);
        tarea.addEventListener("click", function moverAPendientes() {
            pendientesDiv.appendChild(tarea);
            actualizarContadores();

            tarea.removeEventListener("click", moverAPendientes);
            tarea.addEventListener("click", moverARealizadas);
        });
    });

    pendientesDiv.appendChild(tarea);
    actualizarContadores();
});

function actualizarContadores() {
    pendientesCount.textContent = pendientesDiv.children.length;
    realizadasCount.textContent = realizadasDiv.children.length;
}
