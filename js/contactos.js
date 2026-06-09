document.getElementById("formContacto")
.addEventListener("submit", function(e){

    e.preventDefault();

    let nombre =
    document.getElementById("nombre").value;

    document.getElementById("respuesta").innerHTML =
    `✅ Gracias ${nombre}, hemos recibido tu mensaje.`;

    this.reset();

});