
// CONTROL DE SEGURIDAD: Si no inició sesión, vuelve al login
if (localStorage.getItem("sesionActiva") !== "true") {
    window.location.href = "login.html";
}

// Recuperamos información guardada de forma individual
const nombreGuardado = localStorage.getItem("nombreCliente");
const pasajesGuardadas = localStorage.getItem("cantidadPasajes");

// asignamos directamente al texto de las etiquetas HTML
document.getElementById("resumenNombre").textContent = nombreGuardado;
document.getElementById("resumenPasajes").textContent = pasajesGuardadas;

// Botón para cerrar la sesión de forma segura limpia el almacenamiento
document.getElementById("btnCerrar").addEventListener("click", () => {
    localStorage.clear(); // Limpia todo el localStorage (sesión y datos)
    window.location.href = "login.html";
});