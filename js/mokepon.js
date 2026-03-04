alert("¡Bienvenido al juego Mokepon!")

function iniciarJuego() {
    alert("Selecciona tu mascota")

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
}


window.addEventListener("load", iniciarJuego)

function seleccionarMascotaJugador() {
    let mascotaJugador = document.getElementById("mascota-jugador")
    if (document.getElementById("hipodoge").checked) {
        mascotaJugador.innerHTML = "Hipodoge"
    } else if (document.getElementById("capipepo").checked) {
        mascotaJugador.innerHTML = "Capipepo"
    } else if (document.getElementById("ratigueya").checked) {
        mascotaJugador.innerHTML = "Ratigueya"
    } else {
        alert("Selecciona una mascota")
    }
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