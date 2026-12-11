/* ---------------- BARRA LATERAL ---------------- */

const links = document.querySelectorAll('#sidebar a[href^="#"]');

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    links.forEach((l) => {
      l.classList.remove("active");
    });

    link.classList.add("active");
    console.log(link);
  });
});

/* ---------------- PANELES ---------------- */
const dashboard = document.getElementById("dashboard")
const miembros = document.getElementById("miembros")
const maquinas = document.getElementById("maquinas")
const pagos = document.getElementById("pagos")
const calendario = document.getElementById("calendario")

/* ---------------- NAVEGACION ---------------- */
