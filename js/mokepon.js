alert("¡Bienvenido al juego Mokepon!")

let botonSeleccionar = document.getElementById("boton-seleccionar")
let botonFuego = document.getElementById("boton-fuego")
let botonAgua = document.getElementById("boton-agua")
let botonTierra = document.getElementById("boton-tierra")
let botonReiniciar = document.getElementById("boton-reiniciar")

botonSeleccionar.addEventListener("click", seleccionarMascotaJugador)
botonFuego.addEventListener("click", ataqueFuego)
botonAgua.addEventListener("click", ataqueAgua)
botonTierra.addEventListener("click", ataqueTierra)
botonReiniciar.addEventListener("click", reiniciarJuego)

function seleccionarMascotaJugador() {
    alert("¡Has seleccionado tu mascota!")
}

function ataqueFuego() {
    alert("¡Has seleccionado el ataque de fuego!")
}

function ataqueAgua() {
    alert("¡Has seleccionado el ataque de agua!")
}

function ataqueTierra() {
    alert("¡Has seleccionado el ataque de tierra!")
}

function reiniciarJuego() {
    alert("¡El juego se ha reiniciado!")
}