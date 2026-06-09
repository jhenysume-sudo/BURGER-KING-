const carruseles = document.querySelectorAll(".carrusel");

carruseles.forEach(carrusel => {

    const slides = carrusel.querySelectorAll(".slide");
    let indice = 0;

    setInterval(() => {

        slides[indice].classList.remove("activo");

        indice++;

        if (indice >= slides.length) {
            indice = 0;
        }

        slides[indice].classList.add("activo");

    }, 3000);

});