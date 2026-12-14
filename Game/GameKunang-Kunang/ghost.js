let ghostIndex = 88;
let lastMove = 0;

function drawGhost() {
  squares.forEach(s => s.classList.remove("ghost"));
  squares[ghostIndex].classList.add("ghost");
}

// BFS Algorithm untuk mencari jalur terpendek ke Pacman
function findPathToPacman(start) {
  const queue = [[start]];
  const visited = new Set();
  visited.add(start);
  
  while (queue.length > 0) {
    const path = queue.shift();
    const current = path[path.length - 1];
    
    // Jika mencapai Pacman
    if (current === pacmanIndex) {
      return path; // Return jalur lengkap
    }
    
    // Dapatkan tetangga yang valid
    const neighbors = getNeighbors(current);
    
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        const newPath = [...path, neighbor];
        queue.push(newPath);
      }
    }
  }
  
  return []; // Tidak ada jalur yang ditemukan
}

// Fungsi heuristic untuk A* (jarak Manhattan)
function manhattanDistance(a, b) {
  const rowA = Math.floor(a / 10);
  const colA = a % 10;
  const rowB = Math.floor(b / 10);
  const colB = b % 10;
  
  return Math.abs(rowA - rowB) + Math.abs(colA - colB);
}

// A* Algorithm untuk pathfinding yang lebih efisien
function findPathAStar(start, target) {
  const openSet = [start];
  const cameFrom = new Map();
  const gScore = new Map();
  const fScore = new Map();
  
  gScore.set(start, 0);
  fScore.set(start, manhattanDistance(start, target));
  
  while (openSet.length > 0) {
    // Cari node dengan fScore terendah
    let current = openSet[0];
    let currentIndex = 0;
    
    for (let i = 1; i < openSet.length; i++) {
      if (fScore.get(openSet[i]) < fScore.get(current)) {
        current = openSet[i];
        currentIndex = i;
      }
    }
    
    // Jika mencapai target
    if (current === target) {
      // Rekonstruksi jalur
      const path = [current];
      while (cameFrom.has(current)) {
        current = cameFrom.get(current);
        path.unshift(current);
      }
      return path;
    }
    
    // Hapus current dari openSet
    openSet.splice(currentIndex, 1);
    
    // Periksa tetangga
    const neighbors = getNeighbors(current);
    for (const neighbor of neighbors) {
      const tentativeGScore = gScore.get(current) + 1;
      
      if (!gScore.has(neighbor) || tentativeGScore < gScore.get(neighbor)) {
        cameFrom.set(neighbor, current);
        gScore.set(neighbor, tentativeGScore);
        fScore.set(neighbor, tentativeGScore + manhattanDistance(neighbor, target));
        
        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor);
        }
      }
    }
  }
  
  return []; // Tidak ada jalur
}

function moveGhost() {
  if (!gameStarted) return;
  
  // Gunakan A* untuk mencari jalur ke Pacman
  const path = findPathAStar(ghostIndex, pacmanIndex);
  
  if (path.length > 1) {
    // Langkah berikutnya dalam jalur
    const nextStep = path[1];
    
    // Hapus ghost dari posisi lama
    squares[ghostIndex].classList.remove("ghost");
    
    // Update posisi ghost
    ghostIndex = nextStep;
    
    // Gambar ghost di posisi baru
    squares[ghostIndex].classList.add("ghost");
    
    // Cek tabrakan dengan Pacman
    if (ghostIndex === pacmanIndex) {
      setTimeout(() => gameOver(), 100);
    }
  } else {
    // Jika tidak ada jalur yang ditemukan, gerakkan random
    moveGhostRandom();
  }
}

// Fallback: gerakan random jika pathfinding gagal
function moveGhostRandom() {
  const possibleMoves = [];
  const currentRow = Math.floor(ghostIndex / 10);
  const currentCol = ghostIndex % 10;

  // Cek moves yang mungkin
  if (currentCol > 0 && !squares[ghostIndex - 1].classList.contains("wall")) {
    possibleMoves.push(-1); // Left
  }
  if (currentCol < 9 && !squares[ghostIndex + 1].classList.contains("wall")) {
    possibleMoves.push(1); // Right
  }
  if (currentRow > 0 && !squares[ghostIndex - 10].classList.contains("wall")) {
    possibleMoves.push(-10); // Up
  }
  if (currentRow < 9 && !squares[ghostIndex + 10].classList.contains("wall")) {
    possibleMoves.push(10); // Down
  }

  // Pilih move random dari yang mungkin
  if (possibleMoves.length > 0) {
    // Hapus move yang berlawanan dengan last move untuk menghindari bolak-balik
    const filteredMoves = possibleMoves.filter(move => move !== -lastMove);
    const validMoves = filteredMoves.length > 0 ? filteredMoves : possibleMoves;
    
    const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
    const newIndex = ghostIndex + randomMove;

    // Hapus ghost dari posisi lama
    squares[ghostIndex].classList.remove("ghost");

    // Update posisi
    ghostIndex = newIndex;
    lastMove = randomMove;

    // Gambar ghost di posisi baru
    squares[ghostIndex].classList.add("ghost");

    // Cek tabrakan dengan Pacman
    if (ghostIndex === pacmanIndex) {
      setTimeout(() => gameOver(), 100);
    }
  }
}