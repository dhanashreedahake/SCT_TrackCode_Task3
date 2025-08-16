const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const backBtn = document.getElementById("back");
const modeSelect = document.getElementById("mode-select");
const gameSection = document.getElementById("game");

let cells = [];
let currentPlayer = "X";
let gameActive = true;
let gameMode = "";
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Create board
for (let i = 0; i < 9; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.dataset.index = i;
  board.appendChild(cell);
  cells.push(cell);
}

function startGame(mode) {
  gameMode = mode;
  modeSelect.classList.add("hidden");
  gameSection.classList.remove("hidden");
  restartGame();
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (gameState[index] !== "" || !gameActive) return;

  makeMove(index, currentPlayer);
  if (checkWin(currentPlayer)) {
    endGame(`Player ${currentPlayer} wins!`);
    return;
  } else if (gameState.every(cell => cell !== "")) {
    endGame("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  if (gameMode === "pvc" && currentPlayer === "O" && gameActive) {
    setTimeout(() => {
      const emptyIndexes = gameState
        .map((val, idx) => val === "" ? idx : null)
        .filter(idx => idx !== null);
      const randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];
      makeMove(randomIndex, "O");
      if (checkWin("O")) {
        endGame("Computer wins!");
      } else if (gameState.every(cell => cell !== "")) {
        endGame("It's a draw!");
      } else {
        currentPlayer = "X";
        statusText.textContent = "Player X's turn";
      }
    }, 500);
  }
}

function makeMove(index, player) {
  gameState[index] = player;
  cells[index].textContent = player;
}

function checkWin(player) {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (
      gameState[a] === player &&
      gameState[b] === player &&
      gameState[c] === player
    ) {
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
      return true;
    }
  }
  return false;
}

function endGame(message) {
  statusText.textContent = message;
  gameActive = false;
  backBtn.classList.remove("hidden");
}

function restartGame() {
  gameState = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
  backBtn.classList.add("hidden");
}

function goBackToMenu() {
  gameSection.classList.add("hidden");
  modeSelect.classList.remove("hidden");
  gameMode = "";
  restartGame();
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);
backBtn.addEventListener("click", goBackToMenu);

