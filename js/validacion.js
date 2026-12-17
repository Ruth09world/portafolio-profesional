// Obtener los elementos del HTML
const formulario = document.getElementById("formularioContacto");
const modal = document.getElementById("modalValidacion");
const tituloModal = document.getElementById("tituloModal");
const listaErrores = document.getElementById("listaErrores");
const cerrarModal = document.getElementById("cerrarModal");

// Validar al presionar Enviar
formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const errores = [];

    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    const mensaje = document.getElementById("mensaje");

    const choice = document.querySelector(
        'input[name="asunto"]:checked'
    );

    const checkboxes = document.querySelectorAll(
        'input[name="intereses"]:checked'
    );

    // Validar nombre
    if (nombre.value.trim() === "") {
        errores.push("Debes ingresar tu nombre.");
    }

    // Validar correo
    if (!correo.checkValidity()) {
        errores.push("Debes ingresar un correo válido.");
    }

    // Validar Radio Buttons
    if (!choice) {
        errores.push("Debes seleccionar un motivo de contacto.");
    }

    // Validar Checkboxes
    if (checkboxes.length < 2) {
        errores.push("Debes seleccionar al menos dos áreas de interés.");
    }

    // Validar mensaje
    if (mensaje.value.trim() === "") {
        errores.push("Debes escribir un mensaje.");
    }

    // Limpiar los mensajes anteriores
    listaErrores.innerHTML = "";

    // Mostrar resultados
    if (errores.length > 0) {

        tituloModal.textContent = "Revisa tu formulario";

        errores.forEach(function(error) {
            const elemento = document.createElement("li");
            elemento.textContent = error;
            listaErrores.appendChild(elemento);
        });

    } else {

        tituloModal.textContent = "¡Validación exitosa!";

        const elemento = document.createElement("li");
        elemento.textContent =
            "Todos los campos se han completado correctamente.";
        listaErrores.appendChild(elemento);
    }

    // Abrir la ventana modal
    modal.showModal();
});

// Cerrar la ventana modal
cerrarModal.addEventListener("click", function() {
    modal.close();
});