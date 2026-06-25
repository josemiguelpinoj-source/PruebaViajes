// Implementar login

const formLogin = document.getElementById("formLogin");
const contenedorErrores = document.getElementById("errores");

formLogin.addEventListener("submit", (evento) => {
    // Evitamos que la página se recargue sola
    evento.preventDefault();
    contenedorErrores.innerHTML = "";

    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();
    

    let errores = [];

    // Validamos campos obligatorios
    if (usuario === "") {
        errores.push("Debes ingresar un usuario valido");
    }
    if (contrasena === "") {
        errores.push("Debes ingresar una contraseña");
    }
console.log("Usuario leído por JS:", usuario);
console.log("Contraseña leída por JS:", contrasena);
    // Si pasaron la primera validación, verificamos credenciales
    if (errores.length === 0) {
    // Usamos las credenciales de la lista 
        if (usuario === "jose.pino" && contrasena === "js2026jp15")
        let usuarioCorrecto  ="jose.pino";
        let ClaveCorrecta = "js2026jp15"
            
        {
    // Guardamos la sesión activa en el localStorage
            localStorage.setItem("sesionActiva", "true");
    // Redireccionamos
            window.location.href = "formulario.html";
        } else {
            errores.push("Usuario o contraseña incorrectos");
        }
    }

    // Si hay algún error en el arreglo, lo pintamos con tu método .map()
    if (errores.length > 0) {
        contenedorErrores.innerHTML = `
            <ul>
                ${errores.map(error => `<li>${error}</li>`).join("")}
            </ul>
        `;
    
    }
});
