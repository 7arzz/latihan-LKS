let pacmanIndex = 11;
let direction = "right";
let totalDots = 60; // Menghitung dot awal dari layout

function drawPacman() {
  squares.forEach(s => {
    s.classList.remove("pacman", "left", "right", "up", "down");
  });
  squares[pacmanIndex].classList.add("pacman", direction);
}

function movePacman(e) {
  if (!gameStarted) return;
  
  // Cek hanya arrow keys
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
    return;
  }

  e.preventDefault(); // Mencegah scroll halaman
  
  let newIndex = pacmanIndex;
  let newDirection = direction;

  if (e.key === "ArrowLeft" && pacmanIndex % 10 !== 0 && !squares[pacmanIndex - 1].classList.contains("wall")) {
    newIndex = pacmanIndex - 1;
    newDirection = "left";
  } else if (e.key === "ArrowRight" && (pacmanIndex + 1) % 10 !== 0 && !squares[pacmanIndex + 1].classList.contains("wall")) {
    newIndex = pacmanIndex + 1;
    newDirection = "right";
  } else if (e.key === "ArrowUp" && pacmanIndex >= 10 && !squares[pacmanIndex - 10].classList.contains("wall")) {
    newIndex = pacmanIndex - 10;
    newDirection = "up";
  } else if (e.key === "ArrowDown" && pacmanIndex < 90 && !squares[pacmanIndex + 10].classList.contains("wall")) {
    newIndex = pacmanIndex + 10;
    newDirection = "down";
  }

  // Update position
  squares[pacmanIndex].classList.remove("pacman", "left", "right", "up", "down");
  pacmanIndex = newIndex;
  direction = newDirection;

  // Cek jika ada dot
  if (squares[pacmanIndex].querySelector(".dot")) {
    squares[pacmanIndex].innerHTML = "";
    score += 10;
    document.getElementById("score").textContent = score;
    totalDots--;
    
    // Cek apakah semua dot sudah dimakan
    if (totalDots === 0) {
      setTimeout(() => {
        gameWin();
      }, 100);
    }
  }

  // Cek tabrakan dengan ghost
  if (squares[pacmanIndex].classList.contains("ghost")) {
    setTimeout(() => gameOver(), 100);
  }

  drawPacman();
}