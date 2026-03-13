alert("¡Bienvenido al juego Mokepon!")
let ataqueEnemigo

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
    seleccionarMascotaEnemigo()
}

function seleccionarMascotaEnemigo() {
    let mascotaAleatoria = aleatorio(1, 3)
    let mascotaEnemigo = document.getElementById("mascota-enemigo")
    

    if (mascotaAleatoria == 1) {
        mascotaEnemigo.innerHTML = "Hipodoge"
    } else if (mascotaAleatoria == 2) {
        mascotaEnemigo.innerHTML = "Capipepo"
    } else {
        mascotaEnemigo.innerHTML = "Ratigueya"
    }
}

function seleccionarAtaqueEnemigo() {
    let ataqueAleatorio = aleatorio(1, 3)

    if (ataqueAleatorio == 1) {
        ataqueEnemigo = "Fuego"
        alert("El enemigo ha seleccionado el ataque de fuego")
        
    } else if (ataqueAleatorio == 2) {
        ataqueEnemigo = "Agua"
        alert("El enemigo ha seleccionado el ataque de agua")
    } else {
        ataqueEnemigo = "Tierra"
        alert("El enemigo ha seleccionado el ataque de tierra")
    }
    return ataqueEnemigo
}   

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function ataqueFuego() {
    alert("¡Has seleccionado el ataque de fuego!")
    seleccionarAtaqueEnemigo()
}

function ataqueAgua() {
    alert("¡Has seleccionado el ataque de agua!")
    seleccionarAtaqueEnemigo()
}

function ataqueTierra() {
    alert("¡Has seleccionado el ataque de tierra!")
    seleccionarAtaqueEnemigo()
}

function reiniciarJuego() {
    alert("¡El juego se ha reiniciado!")
}