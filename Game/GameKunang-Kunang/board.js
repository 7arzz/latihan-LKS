const layout = [
  1,1,1,1,1,1,1,1,1,1,
  1,0,0,0,0,0,0,0,0,1,
  1,0,1,1,0,1,1,1,0,1,
  1,0,0,0,0,0,0,1,0,1,
  1,1,1,0,1,1,0,1,0,1,
  1,0,0,0,0,0,0,0,0,1,
  1,0,1,1,1,1,1,1,0,1,
  1,0,0,0,0,0,0,0,0,1,
  1,0,1,1,1,1,1,1,0,1,
  1,1,1,1,1,1,1,1,1,1
];

let squares = [];
let walls = [];

function createBoard() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  squares = [];
  walls = [];

  layout.forEach((val, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = index;

    if (val === 1) {
      cell.classList.add("wall");
      walls.push(index);
    }
    
    if (val === 0) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      cell.appendChild(dot);
    }

    grid.appendChild(cell);
    squares.push(cell);
  });
}

function isWall(index) {
  return walls.includes(index);
}

function getNeighbors(index) {
  const neighbors = [];
  const row = Math.floor(index / 10);
  const col = index % 10;
  
  if (col > 0 && !isWall(index - 1)) neighbors.push(index - 1); // Left
  if (col < 9 && !isWall(index + 1)) neighbors.push(index + 1); // Right
  if (row > 0 && !isWall(index - 10)) neighbors.push(index - 10); // Up
  if (row < 9 && !isWall(index + 10)) neighbors.push(index + 10); // Down
  
  return neighbors;
}