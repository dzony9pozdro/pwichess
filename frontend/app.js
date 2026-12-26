import { Chess } from 'https://esm.sh/chess.js';

const game = new Chess();

//próba zmiany pozycji figury
function onDragStart(source, piece) {
    if (game.isGameOver()) {
        return false;
    }

    if (
        (game.turn() === 'w' && piece.startsWith('b')) ||
        (game.turn() === 'b' && piece.startsWith('w'))
    ) {
        return false;
    }
}
//poprawniść ruchu
function onDrop(source, target) {
    try {
        game.move({
            from: source,
            to: target,
            promotion: 'q'
        });
        updateStatus();
        updateHistory();
    }
    catch (error) {
        return 'snapback'
    }
}

//animacja
function onSnapEnd() {
    board.position(game.fen());
}

//aktualizacja statusu
function updateStatus() {
    const status = document.getElementById('status');

    if (game.isCheckmate()) {
        status.textContent = "Szach-mat!";
    }

    else if (game.isThreefoldRepetition()) {
        status.textContent = "Remis! Trzykrotne powtórzenie pozycji.";
    }

    else if (game.isDraw()) {
        status.textContent = "Remis!";
    }

    else {
        const color = game.turn() === 'w'
            ? 'białych'
            : 'czarnych';

        if (game.isCheck()) {
                    status.textContent = "Szach! Ruch " + color;
        } else {
                    status.textContent = "Ruch " + color;
        }
    }
}

//historia ruchów
function updateHistory() {
    const history = game.history();
    const historyElement = document.getElementById('moveHistory');

    historyElement.innerHTML = '';

    for (let i = 0; i <history.length; i+=2) {
        const number = Math.floor(i/2) +1;
        const whiteMove = history[i];
        const blackMove = history[i+1] || '';
        const row = document.createElement('p');

        row.textContent = `${number} ${whiteMove} ${blackMove}`;

        historyElement.appendChild(row);
    }
}

//tworzenie gry
const board = Chessboard('board', {
    draggable: true,
    position: 'start',
    pieceTheme: '/img/{piece}.png',
    onDragStart: onDragStart,
    onDrop: onDrop,
    onSnapEnd: onSnapEnd
});

//nowa gra
document.getElementById('newGame').addEventListener('click', () => {
    game.reset();
    board.start();
    updateStatus();
    updateHistory();
});

//cofnięcie ruchu
document.getElementById('undoMove').addEventListener('click', () => {
    const move = game.undo()

    if (move !== null) {
        board.position(game.fen());
        updateStatus();
        updateHistory();
    }
});
