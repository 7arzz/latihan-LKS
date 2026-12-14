let currentUser = "";
let score = 0;
let ghostInterval;
let gameStarted = false;

// Event listener untuk tombol Start
document.getElementById("loginBtn").onclick = () => {
  currentUser = document.getElementById("username").value.trim();

  if (!currentUser) {
    alert("Isi username terlebih dahulu!");
    return;
  }

  document.getElementById("loginBox").classList.add("hidden");
  startCountdown();
};

function startGame() {
  gameStarted = true;
  document.getElementById("gameBox").classList.remove("hidden");
  document.getElementById("player").textContent = currentUser;
  document.getElementById("score").textContent = score;

  createBoard();
  drawPacman();
  drawGhost();
  updateLeaderboard();

  document.addEventListener("keydown", movePacman);
  
  // Start ghost movement dengan interval yang lebih lambat untuk AI
  ghostInterval = setInterval(moveGhost, 800);
}

function gameOver() {
  gameStarted = false;
  if (ghostInterval) {
    clearInterval(ghostInterval);
  }
  saveScore();
  alert("GAME OVER! Score: " + score);
  location.reload();
}

function gameWin() {
  gameStarted = false;
  if (ghostInterval) {
    clearInterval(ghostInterval);
  }
  saveScore();
  alert("YOU WIN! All dots collected! Score: " + score);
  location.reload();
}