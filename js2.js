const butao = document.querySelector(".bot")
const area = document.querySelector(".area")

butao.addEventListener("click", () =>{
    console.log(area.value);
    const val = area.value
    const vallowersado = val.toLowerCase()
    const vallowersadoetrimzado = vallowersado.trim()
    if (vallowersadoetrimzado=== "jqetdms") {
        console.log("você passou no teste.")
        window.location.href = "index copy.html"
    }
    else {
        area.value = "WRONG PASSWORD."
        setTimeout(() => {
            area.value = ""
        }, 500);
    }
    
})
