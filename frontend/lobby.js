// DO zrobienia: wczytywanie listy gier z serwera, tworzenie i dolaczanie do gier na razie mamy pusta liste i przycisk do testowania ui
const games = [];

const usernameInput = document.getElementById("username");
const gameList = document.getElementById("game-list");
const gameListCards = document.getElementById("game-list-cards");
const menu = document.getElementById("menu");
const waiting = document.getElementById("waiting");
const waitingPlayer = document.getElementById("waiting-player");
const message = document.getElementById("lobby-msg");

usernameInput.value = localStorage.getItem("pwichess-username") || "";

usernameInput.addEventListener("input", () => {
    localStorage.setItem("pwichess-username", usernameInput.value.trim());
});

function requireUsername() {
    const username = usernameInput.value.trim();

    if (!username) {
        message.textContent = "Najpierw wpisz swoją nazwę gracza!";
        usernameInput.focus();
        return null;
    }

    message.textContent = "";
    return username;
}

function refreshMenuVisibility() {
    const compact = !waiting.classList.contains("hidden") || gameList.classList.contains("revealed");
    menu.classList.toggle("hidden", compact);
}

function startWaiting() {
    const username = requireUsername();

    if (!username) {
        return;
    }

    waitingPlayer.textContent = username;
    waiting.classList.remove("hidden");
    refreshMenuVisibility();
}

function stopWaiting() {
    waiting.classList.add("hidden");
    refreshMenuVisibility();
}

// szybka gra dolacza do losowej otwartej gry gdy istnieje lub tworzy nowa 
document.getElementById("random-game").addEventListener("click", () => {
    const username = requireUsername();

    if (!username) {
        return;
    }

    const openGames = games.filter((game) => game.status === "waiting");

    if (openGames.length > 0) {
        joinGame(openGames[Math.floor(Math.random() * openGames.length)]);
    } else {
        startWaiting();
    }
});

document.getElementById("create-game").addEventListener("click", startWaiting);
document.getElementById("cancel-waiting").addEventListener("click", stopWaiting);

const listSection = document.getElementById("game-list-section");

function revealGames() {
    gameList.classList.add("revealed");
    document.body.classList.add("list-open");
    refreshMenuVisibility();
}

function collapseGames() {
    gameList.classList.remove("revealed");
    document.body.classList.remove("list-open");
    refreshMenuVisibility();
}

document.getElementById("join-game").addEventListener("click", () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    revealGames();
});

document.getElementById("close-games").addEventListener("click", () => {
    collapseGames();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// otwieranie listy gier 
listSection.querySelector("h2").addEventListener("click", () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    revealGames();
});
window.addEventListener("scroll", () => {
    const open = gameList.classList.contains("revealed");

    if (!open && window.scrollY > 50) {
        revealGames();
    } else if (open && window.scrollY < 20) {
        collapseGames();
    }
}, { passive: true });

let testCount = 0;

document.getElementById("add-test-game").addEventListener("click", () => {
    testCount++;
    const inProgress = testCount % 2 === 0;
    games.push({
        id: `test-${testCount}`,
        host: `Tester ${testCount}`,
        opponent: inProgress ? `Tester ${testCount + 1}` : null,
        status: inProgress ? "in-progress" : "waiting",
        timeControl: "5+0 (blitz)"
    });
    renderGames();
    revealGames();
});

function renderGames() {
    gameListCards.innerHTML = "";

    if (games.length === 0) {
        const empty = document.createElement("p");
        empty.className = "game-empty";
        empty.textContent = "Na razie brak otwartych gier.";
        gameListCards.appendChild(empty);
        return;
    }

    for (const game of games) {
        const card = document.createElement("div");
        card.className = "game-card";

        const info = document.createElement("div");
        info.className = "game-info";

        const name = document.createElement("span");
        name.className = "game-name";
        name.textContent = `${game.host} vs ${game.opponent || "..."}`;

        const meta = document.createElement("span");
        meta.className = "game-meta";
        meta.textContent = game.timeControl;

        info.appendChild(name);
        info.appendChild(meta);

        const joinButton = document.createElement("button");
        joinButton.className = "btn btn-join";

        if (game.status === "in-progress") {
            joinButton.textContent = "Gra w toku";
            joinButton.disabled = true;
        } else {
            joinButton.textContent = "Dołącz";
            joinButton.addEventListener("click", () => joinGame(game));
        }

        card.appendChild(info);
        card.appendChild(joinButton);
        gameListCards.appendChild(card);
    }
}

function joinGame(game) {
    const username = requireUsername();

    if (!username) {
        return;
    }

    if (game.status !== "waiting") {
        message.textContent = "Ta gra jest już pełna!";
        return;
    }

    window.location.href = `index.html?game=${game.id}&player=${encodeURIComponent(username)}`;
}

renderGames();

// szachownica w tle
// dodano aliasing bo sie bugowalo 
const TILE = 240;
const HALF = TILE / 2;
const DRIFT_MS = 70000;

const rootStyles = getComputedStyle(document.documentElement);
const boardDark = rootStyles.getPropertyValue("--bg").trim();
const boardLight = rootStyles.getPropertyValue("--checker").trim();

const boardCanvas = document.createElement("canvas");
boardCanvas.id = "board-bg";
document.body.prepend(boardCanvas);
const boardCtx = boardCanvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizeBoard() {
    const dpr = window.devicePixelRatio || 1;
    boardCanvas.width = Math.round(window.innerWidth * dpr);
    boardCanvas.height = Math.round(window.innerHeight * dpr);
    boardCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawBoard(time) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const off = ((time / DRIFT_MS) * TILE) % TILE;

    boardCtx.fillStyle = boardDark;
    boardCtx.fillRect(0, 0, w, h);
    boardCtx.fillStyle = boardLight;

    for (let x = -off - TILE; x < w; x += TILE) {
        for (let y = -off - TILE; y < h; y += TILE) {
            boardCtx.fillRect(x, y, HALF, HALF);
            boardCtx.fillRect(x + HALF, y + HALF, HALF, HALF);
        }
    }
}

function boardLoop(time) {
    drawBoard(time);

    if (!reducedMotion) {
        requestAnimationFrame(boardLoop);
    }
}

window.addEventListener("resize", () => {
    resizeBoard();

    if (reducedMotion) {
        drawBoard(0);
    }
});

resizeBoard();
requestAnimationFrame(boardLoop);