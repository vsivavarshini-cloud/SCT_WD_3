let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

function createBoard() {
  boardDiv.innerHTML = "";

  board.forEach((cell, index) => {
    let div = document.createElement("div");
    div.className = "cell";
    div.innerText = cell;

    // Color styling via JS
    if (cell === "X") div.style.color = "#2c7be5";
    if (cell === "O") div.style.color = "#e5533d";

    div.onclick = () => handleClick(index);
    boardDiv.appendChild(div);
  });

  if (gameActive) {
    statusText.innerText = `Player ${currentPlayer}'s Turn`;
  }
}

function handleClick(index) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;

  if (checkWinner()) {
    createBoard();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  createBoard();
}

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameActive = false;

      highlightWinner(a, b, c);
      showPopup(`🎉 Player ${board[a]} Wins!`);

      return true;
    }
  }

  if (!board.includes("")) {
    gameActive = false;
    showPopup("It's a Draw!");
    return true;
  }

  return false;
}

function highlightWinner(a, b, c) {
  setTimeout(() => {
    let cells = document.querySelectorAll(".cell");
    cells[a].classList.add("win");
    cells[b].classList.add("win");
    cells[c].classList.add("win");
  }, 50);
}

function showPopup(message) {
  popupText.innerText = message;
  popup.style.display = "flex";
}

function closePopup() {
  popup.style.display = "none";
  resetGame();
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  createBoard();
}

createBoard();