const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = Array(9).fill("");
let currentPlayer = "X";

function handleCellClick(event) {
  const cell = event.target;
  const index = cell.dataset.index;

  if (board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
}

cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});

function handleCellClick(event) {
  const cell = event.target;
  const index = cell.dataset.index;

  if (board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.classList.add(currentPlayer.toLowerCase());
  switchPlayer();
}

cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function restartGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(function (cell) {
    cell.textContent = '';
    cell.classList.remove('x', 'o');
  });
}

restartBtn.addEventListener('click', restartGame);

function restartGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(function (cell) {
    cell.textContent = '';
    cell.classList.remove('x', 'o');
  });
}

restartBtn.addEventListener('click', restartGame);
