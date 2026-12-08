/**
 * @param {number} m
 * @param {number} n
 * @return {string[]}
 */
function createGrid(m, n) {
  const grid = Array.from({ length: m }, () => Array(n).fill("#"));

  // Walk across the top row to column n - 1
  for (let j = 0; j < n; j++) {
    grid[0][j] = ".";
  }

  // Walk down the last column to row m - 1
  for (let i = 0; i < m; i++) {
    grid[i][n - 1] = ".";
  }

  return grid.map((row) => row.join(""));
}