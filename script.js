//valida nombre y apellido
function validarNombre() {
    var nombre = document.getElementById("nombre").value.trim();
    var error = document.getElementById("errorNombre");

    if (nombre === "") {
        error.innerHTML = "El nombre es obligatorio.";
        return false;
    }
    if (nombre.length < 3) {
        error.innerHTML = "El nombre debe tener al menos 3 caracteres.";
        return false;
    }
    var regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!regex.test(nombre)) {
        error.innerHTML = "Solo se permiten letras, sin numeros ni caracteres especiales.";
        return false;
    }
    error.innerHTML = "";
    return true;
}

//valida DNI
function validarDni() {
    var dni = document.getElementById("dni").value.trim();
    var error = document.getElementById("errorDni");

    if (dni === "") {
        error.innerHTML = "El DNI es obligatorio.";
        return false;
    }
    if (isNaN(dni)) {
        error.innerHTML = "El DNI debe contener solo numeros.";
        return false;
    }
    if (dni.length !== 8) {
        error.innerHTML = "El DNI debe tener exactamente 8 digitos.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

//valida fecha de nacimiento
function validarFecha() {
    var fechaInput = document.getElementById("fechaNacimiento").value;
    var error = document.getElementById("errorFecha");

    if (fechaInput === "") {
        error.innerHTML = "La fecha de nacimiento es obligatoria.";
        return false;
    }

    var fechaNac = new Date(fechaInput);
    var hoy = new Date();
    var edad = hoy.getFullYear() - fechaNac.getFullYear();
    var mes = hoy.getMonth() - fechaNac.getMonth();
    var dia = hoy.getDate() - fechaNac.getDate();

    if (mes < 0 || (mes === 0 && dia < 0)) {
        edad--;
    }
    if (edad < 18) {
        error.innerHTML = "Debe ser mayor de 18 años.";
        return false;
    }
    error.innerHTML = "";
    return true;
}

//Evento del formulario
document.getElementById("formulario").addEventListener("submit", function (e) {
    e.preventDefault();
    var exito = document.getElementById("mensajeExito");
    exito.classList.add("d-none");
    exito.innerHTML = "";
    var v1 = validarNombre();
    var v2 = validarDni();
    var v3 = validarFecha();
    if (v1 && v2 && v3) {
        exito.innerHTML = "Inscripcion enviada con exito!";
        exito.classList.remove("d-none");
        document.getElementById("seccionPreguntas").classList.remove("d-none");
    }
});

//Preguntas progresivas con prompt()
document.getElementById("btnPreguntas").addEventListener("click", function () {
    var contenedor = document.getElementById("respuestas");
    var r1 = prompt("¿Cual es tu nacionalidad?");
    var r2 = prompt("¿Cual es tu nivel de conocimiento en programacion? (Basico / Intermedio / Avanzado)");
    var r3 = prompt("¿Por que elegiste esta carrera?");

    if (r1 === null) r1 = "No respondio";
    if (r2 === null) r2 = "No respondio";
    if (r3 === null) r3 = "No respondio";

    contenedor.innerHTML =
        '<div class="pregunta-card">' +
        '<p><strong>Pregunta 1:</strong> ' + r1 + '</p>' +
        '<p><strong>Pregunta 2:</strong> ' + r2 + '</p>' +
        '<p><strong>Pregunta 3:</strong> ' + r3 + '</p>' +
        '</div>';
});
