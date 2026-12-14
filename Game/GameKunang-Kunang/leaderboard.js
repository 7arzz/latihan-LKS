function getScores() {
  const scores = localStorage.getItem("pacmanScores");
  return scores ? JSON.parse(scores) : {};
}

function saveScore() {
  if (!currentUser || score === 0) return;
  
  let scores = getScores();
  scores[currentUser] = Math.max(score, scores[currentUser] || 0);
  localStorage.setItem("pacmanScores", JSON.stringify(scores));
}

function updateLeaderboard() {
  const board = document.getElementById("leaderboard");
  board.innerHTML = "";
  const scores = getScores();

  // Urutkan dari score tertinggi
  const sortedEntries = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // Top 5 scores

  if (sortedEntries.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No scores yet";
    li.style.opacity = "0.7";
    board.appendChild(li);
    return;
  }

  sortedEntries.forEach(([user, userScore], index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${user}: ${userScore}`;
    
    if (user === currentUser) {
      li.style.background = "#475569";
      li.style.fontWeight = "bold";
    }
    
    board.appendChild(li);
  });
}