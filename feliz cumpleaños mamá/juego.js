
// 🌻 CANDY FLOWERS CON NIVELES + MAPA

const emojis = ["🌻", "🌹", "🌷", "🌼"];
const size = 6;

const board = document.getElementById("board");
const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const goalText = document.getElementById("goal");

let sonido = new Audio("explosion.mp3");

// 🌟 NIVEL DESDE MAPA
let level = parseInt(localStorage.getItem("playLevel")) || 1;

// 💛 progreso guardado
let savedLevel = parseInt(localStorage.getItem("level")) || 1;
if (level > savedLevel) level = savedLevel;

// 🎯 variables del juego
let score = 0;
let goal = 40 * level;

let tiles = [];
let selected = null;

// =========================
// UI
// =========================
function updateUI() {
    scoreText.textContent = score;
    levelText.textContent = level;
    goalText.textContent = goal;
}

// =========================
// CREAR TABLERO
// =========================
function createBoard() {
    board.innerHTML = "";
    tiles = [];

    for (let i = 0; i < size * size; i++) {
        let div = document.createElement("div");
        div.classList.add("cell");

        div.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        div.addEventListener("click", () => selectTile(div));

        board.appendChild(div);
        tiles.push(div);
    }

    updateUI();
}

// =========================
// SELECCIÓN
// =========================
function selectTile(tile) {

    if (!selected) {
        selected = tile;
        tile.style.border = "2px solid red";
        return;
    }

    swap(selected, tile);
    selected.style.border = "none";
    selected = null;

    setTimeout(checkBoard, 200);
}

// =========================
// SWAP
// =========================
function swap(a, b) {
    let temp = a.textContent;
    a.textContent = b.textContent;
    b.textContent = temp;
}

// =========================
// VERIFICAR MATCH
// =========================
function checkBoard() {

    let match = false;

    // =========================
    // HORIZONTAL
    // =========================
    for (let i = 0; i < tiles.length; i++) {

        let col = i % size;
        let base = tiles[i].textContent;

        if (col <= size - 3) {

            // 4 en línea
            if (
                col <= size - 4 &&
                tiles[i].textContent === base &&
                tiles[i+1].textContent === base &&
                tiles[i+2].textContent === base &&
                tiles[i+3].textContent === base &&
                base !== ""
            ) {
                tiles[i].textContent = "";
                tiles[i+1].textContent = "";
                tiles[i+2].textContent = "";
                tiles[i+3].textContent = "";

                score += 40;
                match = true;
            }

            // 3 en línea
            else if (
                tiles[i].textContent === base &&
                tiles[i+1].textContent === base &&
                tiles[i+2].textContent === base &&
                base !== ""
            ) {
                tiles[i].textContent = "";
                tiles[i+1].textContent = "";
                tiles[i+2].textContent = "";

                score += 20;
                match = true;
            }
        }
    }

    // =========================
    // VERTICAL
    // =========================
    for (let i = 0; i < tiles.length - size * 3; i++) {

        let base = tiles[i].textContent;

        // 4 vertical
        if (
            tiles[i].textContent === base &&
            tiles[i + size].textContent === base &&
            tiles[i + size * 2].textContent === base &&
            tiles[i + size * 3].textContent === base &&
            base !== ""
        ) {
            tiles[i].textContent = "";
            tiles[i + size].textContent = "";
            tiles[i + size * 2].textContent = "";
            tiles[i + size * 3].textContent = "";

            score += 40;
            match = true;
        }

        // 3 vertical
        else if (
            i < tiles.length - size * 2 &&
            tiles[i].textContent === base &&
            tiles[i + size].textContent === base &&
            tiles[i + size * 2].textContent === base &&
            base !== ""
        ) {
            tiles[i].textContent = "";
            tiles[i + size].textContent = "";
            tiles[i + size * 2].textContent = "";

            score += 20;
            match = true;
        }
    }

    // 🔊 sonido
    if (match) {
        sonido.currentTime = 0;
        sonido.play();
    }

    refillBoard();

    // =========================
    // PASAR NIVEL
    // =========================
    if (score >= goal) {
        nextLevel();
    }

    updateUI();
}

// =========================
// RELLENAR TABLERO
// =========================
function refillBoard() {
    tiles.forEach(t => {
        if (t.textContent === "") {
            t.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        }
    });
}

// =========================
// SIGUIENTE NIVEL
// =========================
function nextLevel() {

    alert("💛 Nivel " + level + " completado!");

    level++;
    localStorage.setItem("level", level);

    if (level > 100) {
        alert("🎉 ¡Completaste todos los niveles 🌻💛!");
        level = 100;
        return;
    }

    score = 0;
    goal = 40 * level;

    createBoard();
}

// iniciar
createBoard();