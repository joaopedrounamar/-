let texto = document.querySelector(".meacha")
let horas = document.querySelector(".horas")
let min = document.querySelector(".minutos")
let secs = document.querySelector(".secs")

const dataapensar = 1796511600

let dias = Math.floor((((dataapensar - Date.now() / 1000) / 60) / 60) / 24)
let hora = Math.floor((((dataapensar - Date.now() / 1000) / 60) / 60))
let minutos = Math.floor(((dataapensar - Date.now() / 1000) / 60))
let segundos = Math.floor(dataapensar - Date.now() / 1000)

function mudahora() {
let dias = Math.floor((((dataapensar - Date.now() / 1000) / 60) / 60) / 24)
let hora = Math.floor((((dataapensar - Date.now() / 1000) / 60) / 60))
let minutos = Math.floor(((dataapensar - Date.now() / 1000) / 60))
let segundos = Math.floor(dataapensar - Date.now() / 1000)

texto.textContent =  dias + " d."
horas.textContent = hora - (dias * 24) + " h."
min.textContent = minutos - (hora * 60) + " m."
secs.textContent = segundos - (minutos * 60) + " s."
}

mudahora()

setInterval(mudahora, 1000)
