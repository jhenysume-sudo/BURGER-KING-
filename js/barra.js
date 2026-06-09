
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

});

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});
