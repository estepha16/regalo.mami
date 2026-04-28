
// =========================
// 🎵 MÚSICA + INICIO
// =========================

window.addEventListener("load", function () {

    const musica = document.getElementById("musica");
    const overlay = document.getElementById("overlay");

    // 🎧 asegurar volumen
    if (musica) {
        musica.volume = 0.7;
    }

    // 🎬 si existe pantalla de inicio
    if (overlay) {

        overlay.addEventListener("click", () => {

            // 🔊 reproducir música (requiere interacción)
            if (musica) {
                musica.play().catch(err => {
                    console.log("Autoplay bloqueado:", err);
                });
            }

            // 💛 ocultar pantalla
            overlay.style.display = "none";
        });

    } else {

        // ⚠️ fallback si no hay overlay
        document.body.addEventListener("click", () => {
            if (musica) {
                musica.play().catch(err => {
                    console.log("Autoplay bloqueado:", err);
                });
            }
        }, { once: true });
    }
});


// =========================
// 🌻 GIRASOLES CAÍDA (SI LO USAS)
// =========================

function crearGirasol() {
    const girasol = document.createElement("div");
    girasol.classList.add("girasol");
    girasol.innerHTML = "🌻";

    girasol.style.left = Math.random() * 100 + "vw";
    girasol.style.fontSize = (Math.random() * 20 + 20) + "px";
    girasol.style.animationDuration = (Math.random() * 3 + 4) + "s";
    girasol.style.animationName = Math.random() > 0.5 ? "caer1" : "caer2";

    document.body.appendChild(girasol);

    setTimeout(() => {
        girasol.remove();
    }, 7000);
}

// 🌻 lluvia suave
setInterval(crearGirasol, 500);