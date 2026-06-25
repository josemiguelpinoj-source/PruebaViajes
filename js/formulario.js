
// CONTROL DE SEGURIDAD: Si no inició sesión, vuelve al login
if (localStorage.getItem("sesionActiva") !== "true") {
    window.location.href = "login.html";
}

const formViajes = document.getElementById("formViajes");
const contenedorErrores = document.getElementById("errores");

formViajes.addEventListener("submit", (evento) => {
    evento.preventDefault();
    contenedorErrores.innerHTML = "";

    const nombre = document.getElementById("nombre").value.trim();
    const pasajes = document.getElementById("pasajes").value.trim();

    let errores = [];

    // Validamos que no estén vacíos
    if (nombre === "") {
        errores.push("Debes ingresar el nombre del cliente");
    } else if (nombre.length < 3 || nombre.length > 100) {
        errores.push("El nombre debe tener entre 3 y 100 caracteres");
    }

    if (entradas === "") {
        errores.push("Debes ingresar la cantidad de pasajes");
    } else {
        const numPasajes = parseInt(pasajes);
        if (numPasajes < 1 || numPasajes > 10) {
            errores.push("La cantidad de pasajes debe estar entre 1 y 50");
        }
    }

    // Comprobamos errores
    if (errores.length > 0) {
        contenedorErrores.innerHTML = `
            <ul>
                ${errores.map(error => `<li>${error}</li>`).join("")}
            </ul>
        `;
    } else {
        // Si todo está correcto, guardamos de forma simple e individual como pide la pauta
        localStorage.setItem("nombreCliente", nombre);
        localStorage.setItem("cantidadPasajes", pasajes);

        window.location.href = "exito.html";
    }
});
