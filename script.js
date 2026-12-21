const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

function handleCellClick(event) {
  const cell = event.target;
  const index = cell.dataset.index;

  if (!gameActive || board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  const winningLine = getWinningLine();
  if (winningLine) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;

    winningLine.forEach(function (i) {
      cells[i].classList.add("win");
    });

    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  switchPlayer();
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
  board = Array(9).fill("");
  currentPlayer = "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win");
  });
}

restartBtn.addEventListener("click", restartGame);

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.classList.remove("x", "o");
  });
}

restartBtn.addEventListener("click", restartGame);

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinningLine() {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}
