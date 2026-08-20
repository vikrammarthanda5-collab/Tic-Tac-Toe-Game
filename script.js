const boxes = document.querySelectorAll(".box");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", ""];

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Add click event to all 9 boxes
boxes.forEach((box, index) => {
    box.addEventListener("click", function () {

        if (!gameActive) return;

        // Don't allow clicking an occupied box
        if (board[index] !== "") return;

        // Add player's move
        board[index] = currentPlayer;
        box.textContent = currentPlayer;

        if (currentPlayer === "X") {
            box.classList.add("x");
        } else {
            box.classList.add("o");
        }

        checkGame();
    });
});

function checkGame() {

    // Check all winning combinations
    for (let pattern of winningPatterns) {

        const first = board[pattern[0]];
        const second = board[pattern[1]];
        const third = board[pattern[2]];

        if (
            first !== "" &&
            first === second &&
            second === third
        ) {

            // Highlight winning boxes
            boxes[pattern[0]].classList.add("winner");
            boxes[pattern[1]].classList.add("winner");
            boxes[pattern[2]].classList.add("winner");

            statusText.textContent = `Player ${currentPlayer} Wins!`;

            gameActive = false;
            return;
        }
    }

    // Check draw
    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// Restart button
restartButton.addEventListener("click", restartGame);

function restartGame() {

    currentPlayer = "X";
    gameActive = true;

    board = ["", "", "", "", "", "", "", ""];

    boxes.forEach((box) => {
        box.textContent = "";
        box.classList.remove("x");
        box.classList.remove("o");
        box.classList.remove("winner");
    });

    statusText.textContent = "Player X's Turn";
}