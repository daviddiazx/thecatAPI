const boton = document.getElementById("gatitoBoton");
const foto = document.getElementById("foto");

function obtenerGatito() {
    foto.src = "https://cdn2.thecatapi.com/images/6p3.gif";
}

boton.addEventListener("click", obtenerGatito);
