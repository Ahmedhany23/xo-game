const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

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

const scores = { X: 0, O: 0, draws: 0 };
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawEl = document.getElementById("score-draw");
const resetScoresBtn = document.getElementById("reset-scores");

function getWinningLine() {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draws;
}

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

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
    scores[currentPlayer]++;
    updateScoreboard();
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
    scores.draws++;
    updateScoreboard();
    return;
  }

  switchPlayer();
}

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win");
  });
}

function resetScores() {
  scores.X = 0;
  scores.O = 0;
  scores.draws = 0;
  updateScoreboard();
  restartGame();
}

cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});
restartBtn.addEventListener("click", restartGame);
resetScoresBtn.addEventListener("click", resetScores);