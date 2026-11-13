
// Página de Arte En Papelitos
console.log("¡Bienvenidos a Arte En Papelitos!");


const filtros = document.querySelectorAll(".filtro");
const productos = document.querySelectorAll(".producto");

filtros.forEach(filtro => {
    filtro.addEventListener("click", () => {

        filtros.forEach(btn => btn.classList.remove("activo"));
        filtro.classList.add("activo");

        const categoria = filtro.dataset.categoria;

        productos.forEach(producto => {
            if (
                categoria === "todos" ||
                producto.dataset.categoria === categoria
            ) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        });
    });
});


const visor = document.getElementById("visor-imagen");
const imagenAmpliada = document.getElementById("imagen-ampliada");
const cerrarVisor = document.querySelector(".cerrar-visor");

document.querySelectorAll(".producto img").forEach(imagen => {

    imagen.addEventListener("click", () => {
        imagenAmpliada.src = imagen.src;
        imagenAmpliada.alt = imagen.alt;
        visor.classList.add("visible");
    });

});

cerrarVisor.addEventListener("click", () => {
    visor.classList.remove("visible");
});

visor.addEventListener("click", (evento) => {
    if (evento.target === visor) {
        visor.classList.remove("visible");
    }
});
