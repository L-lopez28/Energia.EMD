const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;
        if (top < trigger) {
            section.classList.add("active");
        }
    });
});
function enviarWhatsApp() {
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;

    let texto = `Hola, soy ${nombre}%0ACorreo: ${correo}%0AConsulta: ${mensaje}`;

    let url = `https://wa.me/51935167115?text=${texto}`;
    window.open(url, "_blank");
}