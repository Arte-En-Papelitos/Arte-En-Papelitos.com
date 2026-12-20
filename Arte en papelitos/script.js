

// Página de Arte En Papelitos
console.log("¡Bienvenidos a Arte En Papelitos!");


document.addEventListener("DOMContentLoaded", function () {

    const visor = document.getElementById("visor-imagen");
    const imagenGrande = document.getElementById("imagen-ampliada");
    const cerrar = document.querySelector(".cerrar-visor");

    if (!visor || !imagenGrande || !cerrar) {
        console.log("No se encontró el visor");
        return;
    }

    const imagenes = document.querySelectorAll(".producto img");

    console.log("Imágenes encontradas:", imagenes.length);

    imagenes.forEach(imagen => {

        imagen.style.cursor = "zoom-in";

        imagen.addEventListener("click", function () {

            imagenGrande.src = this.src;
            imagenGrande.alt = this.alt;
            visor.classList.add("visible");

        });

    });

    function cerrarImagen() {
        visor.classList.remove("visible");
        imagenGrande.src = "";
    }

    cerrar.addEventListener("click", cerrarImagen);

    visor.addEventListener("click", function(e) {
        if (e.target === visor) {
            cerrarImagen();
        }
    });

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") {
            cerrarImagen();
        }
    });

});


