
let formRegistro = document.getElementById("formulario");

if(formRegistro){
    formRegistro.addEventListener("submit", function(e){

        e.preventDefault();

        let mensaje = document.getElementById("mensaje");
        mensaje.textContent = "";

        let nombre = document.getElementById("nombre").value;
        let usuario = document.getElementById("usuario").value;
        let correo = document.getElementById("correo").value;
        let clave = document.getElementById("clave").value;
        let repetir = document.getElementById("repetir").value;
        let fecha = document.getElementById("fecha").value;

        if(nombre === "" || usuario === "" || correo === "" || clave === "" || repetir === "" || fecha === ""){
            mensaje.style.color = "red";
            mensaje.textContent = "Completa todos los campos obligatorios";
            return;
        }

        if(clave !== repetir){
            mensaje.style.color = "red";
            mensaje.textContent = "Las contraseñas no coinciden";
            return;
        }

        if(clave.length < 6 || clave.length > 18){
            mensaje.style.color = "red";
            mensaje.textContent = "La contraseña debe tener entre 6 y 18 caracteres";
            return;
        }

        if(!/[A-Z]/.test(clave) || !/[0-9]/.test(clave)){
            mensaje.style.color = "red";
            mensaje.textContent = "Debe tener mayúscula y número";
            return;
        }

        mensaje.style.color = "lime";
        mensaje.textContent = "Registro exitoso";

        formRegistro.reset();
    });
}

let formLogin = document.getElementById("LoginForm");

    if(formLogin){
         formLogin.addEventListener("submit", function(e){

            e.preventDefault();

            let mensaje = document.getElementById("mensaje");
            let usuario = document.getElementById("usuario").value;
             let clave = document.getElementById("clave").value;

            if(usuario === "" || clave === ""){
                mensaje.textContent = "Completa todos los campos";
                return;
         }

        mensaje.textContent = "Inicio de sesión exitoso";
    });
}

let formRecuperar = document.getElementById("recuperarForm");

if(formRecuperar){
    formRecuperar.addEventListener("submit", function(e){

        e.preventDefault();

        let mensaje = document.getElementById("mensaje");
        let correo = document.getElementById("correo").value;

        if(correo === ""){
            mensaje.textContent = "Introduce tu correo";
            return;
        }

        mensaje.textContent = "Se ha enviado un enlace de recuperación";
    });
}


let formPerfil = document.getElementById("perfilForm");

if(formPerfil){
    formPerfil.addEventListener("submit", function(e){

        e.preventDefault();

        let mensaje = document.getElementById("mensaje");

        let nombre = document.getElementById("nombre").value;
        let correo = document.getElementById("correo").value;

        if(nombre === "" || correo === ""){
            mensaje.textContent = "Completa los campos";
            return;
        }

        mensaje.textContent = "Perfil actualizado correctamente";
    });
}