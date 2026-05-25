function ocultarLabel(labelId) {
    var label = document.getElementById(labelId);
    if (label) {
        label.style.display = "none";
    }
}


function mostrarLabel(labelId) {
    var label = document.getElementById(labelId);
    var campo = document.getElementById(labelId.replace('Label', ''));
    if (label && campo && campo.value === "") {
        label.style.display = "block";
    }
}


function validarFormulario() {
    var correoInput = document.getElementById('correo');
    var contrasenaInput = document.getElementById('contrasena');
    var confirmarContrasenaInput = document.getElementById('confirmarContrasena');

    if (!isValidEmail(correoInput.value)) {
        alert('Por favor, ingrese un correo electrónico válido.');
        return false;
    }

    if (contrasenaInput.value.length < 8) {
        alert('La contraseña debe tener al menos 8 caracteres.');
        return false;
    }

    if (contrasenaInput.value !== confirmarContrasenaInput.value) {
        alert('Las contraseñas no coinciden.');
        return false;
    }   
}
function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


