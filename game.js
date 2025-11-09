// DOM Elements
const gameBoard = document.getElementById('gameBoard');
const statusText = document.getElementById('status-text');
const playerScore = document.getElementById('playerScore');
const computerScore = document.getElementById('computerScore');
const drawScore = document.getElementById('drawScore');
const resetBtn = document.getElementById('resetBtn');

// Game State
let board = [];
let currentPlayer = 'X';
let gameActive = true;
let scores = { player: 0, computer: 0, draws: 0 };

function initializeGame() {
  board = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
  ];
  currentPlayer = 'X';
  gameActive = true;
  statusText.textContent = 'Your Turn';
  createBoard();
}

function createBoard() {
  gameBoard.innerHTML = '';
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cell = document.createElement('button');
      cell.classList.add('cell');
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.addEventListener('click', () => handleCellClick(row, col, cell));
      gameBoard.appendChild(cell);
    }
  }
}

function handleCellClick(row, col, cell) {
  if (board[row][col] !== '' || !gameActive || currentPlayer !== 'X') return;
  makeMove(row, col, cell, 'X');
  if (checkEndGame()) return;

  currentPlayer = 'O';
  statusText.textContent = 'Computer Thinking...';
  setTimeout(() => gameActive && computerMove(), 800);
}

function makeMove(row, col, cell, player) {
  board[row][col] = player;
  cell.textContent = player;
  cell.classList.add(player.toLowerCase(), 'animate');
  cell.disabled = true;
}

function computerMove() {
  let move = findWinningMove('O') || findWinningMove('X') || getCenterMove() || getRandomMove();
  if (!move) return;

  const cell = document.querySelector(`[data-row="${move.row}"][data-col="${move.col}"]`);
  makeMove(move.row, move.col, cell, 'O');
  if (checkEndGame()) return;

  currentPlayer = 'X';
  statusText.textContent = 'Your Turn';
}

function findWinningMove(player) {
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c] === '') {
        board[r][c] = player;
        const win = checkWinner();
        board[r][c] = '';
        if (win === player) return { row: r, col: c };
      }
    }
  }
  return null;
}

function getCenterMove() {
  return board[1][1] === '' ? { row: 1, col: 1 } : null;
}

function getRandomMove() {
  const available = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      if (board[r][c] === '') available.push({ row: r, col: c });
  return available.length ? available[Math.floor(Math.random() * available.length)] : null;
}

function checkWinner() {
  const lines = [
    [[0,0],[0,1],[0,2]], [[1,0],[1,1],[1,2]], [[2,0],[2,1],[2,2]],
    [[0,0],[1,0],[2,0]], [[0,1],[1,1],[2,1]], [[0,2],[1,2],[2,2]],
    [[0,0],[1,1],[2,2]], [[0,2],[1,1],[2,0]]
  ];
  for (const line of lines) {
    const [a,b,c] = line;
    if (board[a[0]][a[1]] && board[a[0]][a[1]] === board[b[0]][b[1]] && board[a[0]][a[1]] === board[c[0]][c[1]]) {
      highlightWinningCells(line);
      return board[a[0]][a[1]];
    }
  }
  return null;
}

function checkEndGame() {
  const winner = checkWinner();
  if (winner) {
    gameActive = false;
    if (winner === 'X') {
      statusText.textContent = 'You Win! 🥇';
      scores.player++;
      playerScore.textContent = scores.player;
    } else {
      statusText.textContent = 'Computer Wins! 💻';
      scores.computer++;
      computerScore.textContent = scores.computer;
    }
    return true;
  }
  if (board.flat().every(cell => cell !== '')) {
    gameActive = false;
    statusText.textContent = "It's a Draw! 🤝";
    scores.draws++;
    drawScore.textContent = scores.draws;
    return true;
  }
  return false;
}

function highlightWinningCells(line) {
  line.forEach(([r, c]) => {
    const cell = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
    cell.classList.add('winner');
  });
}

function resetGame() {
  gameBoard.style.opacity = '0.5';
  setTimeout(() => {
    initializeGame();
    gameBoard.style.opacity = '1';
  }, 400);
}

document.addEventListener('DOMContentLoaded', () => {
  initializeGame();
  resetBtn.addEventListener('click', resetGame);
});
