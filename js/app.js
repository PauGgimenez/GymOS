/* ---------------- NAVEGACIÓN ---------------- */
const h1Pestaña = document.getElementById("pestaña")
const links = document.querySelectorAll('#sidebar a[href^="#"]');
const sections = document.querySelectorAll(".contenido-principal section");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Quitar la clase a todos y se la pongo al pulsado
    links.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    // Ocultar secciones
    sections.forEach((s) => {
      s.hidden = true;
    });

    // Buscar la seccion que indica el href y mostrar
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      section.hidden = false;
      h1Pestaña.textContent = link.title
    }
  });
});
/* ---------------- SECCIONES  ---------------- */
const programa = document.getElementById("programa")
const seccionLogin = document.getElementById("inicio-sesion")
  


/* ---------------- FORMULARIO INICIO SESION  ---------------- */

const formularioLogin = document.getElementById("formulario-inicio")
const campoUsuario = document.getElementById("usuario")
const campoContrasena = document.getElementById("contrasena")
const avisoLogin = document.getElementById("aviso-login")

function inicioSesion(evento) {
  evento.preventDefault();
  const usuario = campoUsuario.value.trim().toLowerCase()
  const contrasena = campoContrasena.value


  if (usuario === "paugg" && contrasena === "1234") {
    seccionLogin.hidden = true
    programa.hidden = false
     avisoLogin.textContent = ""
    
    
  } else {
    avisoLogin.textContent = "Usuario o contraseña incorrecto"
    campoContrasena.value = ""
  
    return;
  }


}

formularioLogin.addEventListener("submit", (evento) => inicioSesion(evento))



