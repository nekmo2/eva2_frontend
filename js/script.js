// =========================
// NAVBAR SCROLL
// =========================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }

});


// =========================
// SCROLL SUAVE
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =========================
// VALIDACION FORMULARIO
// =========================

const formulario = document.getElementById("contactForm");

if(formulario){

    formulario.addEventListener("submit", function(e){

        e.preventDefault();

        // Inputs

        const nombre = document.getElementById("nombre");
        const correo = document.getElementById("correo");
        const mensaje = document.getElementById("mensaje");

        // Errores

        const errorNombre = document.getElementById("errorNombre");
        const errorCorreo = document.getElementById("errorCorreo");
        const errorMensaje = document.getElementById("errorMensaje");

        const mensajeExito = document.getElementById("mensajeExito");

        // Limpiar errores

        errorNombre.textContent = "";
        errorCorreo.textContent = "";
        errorMensaje.textContent = "";

        mensajeExito.classList.add("d-none");

        let valido = true;

        // Validar nombre

        if(nombre.value.trim() === ""){

            errorNombre.textContent =
                "Ingrese su nombre";

            valido = false;
        }

        // Validar correo

        const regexCorreo =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(correo.value.trim() === ""){

            errorCorreo.textContent =
                "Ingrese un correo";

            valido = false;

        } else if(!regexCorreo.test(correo.value)){

            errorCorreo.textContent =
                "Correo inválido";

            valido = false;
        }

        // Validar mensaje

        if(mensaje.value.trim() === ""){

            errorMensaje.textContent =
                "Ingrese un mensaje";

            valido = false;
        }

        // Éxito

        if(valido){

            mensajeExito.classList.remove("d-none");

            formulario.reset();

        }

    });

}