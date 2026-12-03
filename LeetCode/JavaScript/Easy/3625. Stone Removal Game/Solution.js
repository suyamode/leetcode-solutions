/**
 * @param {number} n
 * @return {boolean}
 */
function canAliceWin(n) {
  let stonesLeft = n;
  let move = 10;
  let isAliceTurn = true;

  while (move >= 1 && stonesLeft >= move) {
    stonesLeft -= move;
    const nextMove = move - 1;

    // If the next player cannot make a valid move, current player wins
    if (nextMove < 1 || stonesLeft < nextMove) {
      return isAliceTurn;
    }

    move = nextMove;
    isAliceTurn = !isAliceTurn;
  }

  // Alice couldn't even make her first move (n < 10)
  return false;
}

// Examples:
console.log(canAliceWin(9));  // false (Alice can't remove 10)
console.log(canAliceWin(10)); // true  (Alice removes 10, 0 left; Bob needs 9 -> loses)
console.log(canAliceWin(18)); // true  (Alice: 10 -> 8 left; Bob needs 9 -> loses)
console.log(canAliceWin(19)); // false (Alice: 10 -> 9 left; Bob: 9 -> 0 left; Alice needs 8 -> loses)