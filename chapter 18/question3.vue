<!-- Conway’s Game of Life is a simple simulation that creates artificial “life” on a grid, each cell of which is either alive or not. Each generation (turn), the following rules are applied:

Any live cell with fewer than two or more than three live neighbors dies.

Any live cell with two or three live neighbors lives on to the next generation.

Any dead cell with exactly three live neighbors becomes a live cell.

A neighbor is defined as any adjacent cell, including diagonally adjacent ones.

Note that these rules are applied to the whole grid at once, not one square at a time. That means the counting of neighbors is based on the situation at the start of the generation, and changes happening to neighbor cells during this generation should not influence the new state of a given cell.

Implement this game using whichever data structure you find appropriate. Use Math.random to populate the grid with a random pattern initially. Display it as a grid of checkbox fields, with a button next to it to advance to the next generation. When the user checks or unchecks the checkboxes, their changes should be included when computing the next generation. -->



<div id="grid"></div>
<button id="next">Next generation</button>

<script>
  // Your code here.
    let grid = document.querySelector("#grid");
    let checkboxes = [];
  let width=10;
  let height =10;
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let box = document.createElement("input");
      box.type = "checkbox";
      grid.appendChild(box);
      checkboxes.push(box);
    }
    grid.appendChild(document.createElement("br"));
  }
  //console.log(checkboxes[1].checked=true);
  var randomNumbers = Array.from({ length: 100 }, () => Math.floor(Math.random() * 100));
  let number;
  for ( number of randomNumbers){
    checkboxes[number].checked=true;   
  }

//took help to count neighbour formulae.
function countNeighbors(grid, x, y) {
    let count = 0;
    for (let y1 = Math.max(0, y - 1); y1 <= Math.min(10 - 1, y + 1); y1++) {
      for (let x1 = Math.max(0, x - 1); x1 <= Math.min(10 - 1, x + 1); x1++) {
        if ((x1 != x || y1 != y) && grid[x1 + y1 * 10]) {
          count++;
        }
      }
    }
    return count;
  }

function nextGeneration(grid) {
    let newGrid = new Array(width * height);
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < height; x++) {
        let neighbors = countNeighbors(grid, x, y);
        let position = x + y * width; //formula to calculate exact position in grid
        //console.log(position);

        
        if (neighbors < 2 || neighbors > 3) {
          newGrid[position] = false;
        } else if (neighbors == 2) {
          newGrid[position] = grid[position];
        } else {
          newGrid[position] = true;
        }
      }
    }
    return newGrid;
  }

  function checkboxesFromGrid(grid) {
    grid.forEach((value, i) => checkboxes[i].checked = value);
  }
  
    function turn() {
    checkboxesFromGrid(nextGeneration(checkboxes.map(box => box.checked)));
  }

  document.querySelector("#next").addEventListener("click", turn);
  
</script>