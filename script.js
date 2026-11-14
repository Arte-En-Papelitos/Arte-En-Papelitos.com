

// Página de Arte En Papelitos
console.log("¡Bienvenidos a Arte En Papelitos!");

// AMPLIAR FOTOGRAFIAS
const visor = document.getElementById("visor");
const imagenGrande = document.getElementById("imagenGrande");

if (visor && imagenGrande) {

    document.querySelectorAll(".producto img").forEach(imagen => {

        imagen.style.cursor = "pointer";

        imagen.addEventListener("click", () => {
            imagenGrande.src = imagen.src;
            imagenGrande.alt = imagen.alt;
            visor.style.display = "flex";
        });

    });

    function cerrarImagen() {
        visor.style.display = "none";
        imagenGrande.src = "";
    }

    visor.addEventListener("click", cerrarImagen);
}