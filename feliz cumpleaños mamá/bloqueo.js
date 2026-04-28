let fecha = new Date(2026, 4, 6, 8, 0, 0).getTime();
let hoy = new Date().getTime();

// admin
let url = new URL(window.location.href);
let esAdmin = url.searchParams.get("admin") === "123";

let bloqueo = document.getElementById("bloqueo");
let contenido = document.getElementById("contenido");
let regalo = document.getElementById("regalo");
let musica = document.getElementById("musica");

if (hoy >= fecha || esAdmin) {
    bloqueo.style.display = "none";
    regalo.style.display = "flex";
    musica.play().catch(()=>{});
} else {
    bloqueo.style.display = "flex";
}

// 🎁 abrir regalo
function abrirRegalo() {

    let regalo = document.getElementById("regalo");

    regalo.innerHTML = `
        <div class="cake">
            <div class="velita">🕯️</div>
            <div class="pastel">🎂</div>
        </div>

        <h1 class="mensaje-final">¡Feliz Cumpleaños Julisa! 💛</h1>
        <p class="mensaje-extra">Eres el corazón de nuestra familia 🌻</p>
    `;

    // sonido bonito
    let sonido = new Audio("https://www.soundjay.com/human/applause-8.mp3");
    sonido.play();

    // después pasa al contenido real
    setTimeout(() => {
        document.getElementById("contenido").style.display = "block";
        iniciarCarga();
    }, 4000);
}

// 💌 carta
function abrirCarta(){
    let regalo = document.getElementById("regalo");

    regalo.innerHTML = `
        <div class="contenido-carta">
            <h1>Para ti, Julisa 💛🌻</h1>
            <p>
            Gracias por todo lo que haces por mí 💛<br><br>
            Eres mi apoyo, mi ejemplo y mi mayor orgullo 🌻✨<br><br>
            Te amo muchísimo mamá 🥹💛
            </p>
        </div>
    `;

    setTimeout(()=>{
        contenido.style.display="block";
        iniciarCarga();
    },5000);
}