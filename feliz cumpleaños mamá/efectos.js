let fecha = new Date("May 6, 2026").getTime();

setInterval(()=>{
let ahora=new Date().getTime();
let d=fecha-ahora;

if(d<0){
document.getElementById("contador").innerHTML="🎉 Hoy es su día 💛";
}else{
let dias=Math.floor(d/(1000*60*60*24));
document.getElementById("contador").innerHTML="Faltan "+dias+" días 🎂";
}
},1000);

// 🌸 LLUVIA DE PÉTALOS MEJORADA

// 🌻 LLUVIA DE GIRASOLES

function crearGirasol() {
    const girasol = document.createElement("div");
    girasol.classList.add("girasol");

    // emoji de girasol
    girasol.innerHTML = "🌻";

    // posición horizontal aleatoria
    girasol.style.left = Math.random() * 100 + "vw";

    // tamaño aleatorio
    let size = Math.random() * 20 + 20;
    girasol.style.fontSize = size + "px";

    // duración de caída
    girasol.style.animationDuration = (Math.random() * 3 + 4) + "s";

    // animación lateral aleatoria
    girasol.style.animationName = Math.random() > 0.5 ? "caer1" : "caer2";

    document.body.appendChild(girasol);

    // eliminar después
    setTimeout(() => {
        girasol.remove();
    }, 7000);
}

// frecuencia (optimizada para celular)
setInterval(crearGirasol, 500);

setInterval(crearGirasol,300);