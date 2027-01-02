/**
 * @param {string} s
 * @return {number}
 */
function secondHighest(s) {
  let largest = -1;
  let secondLargest = -1;

  for (const ch of s) {
    if (ch >= '0' && ch <= '9') {
      const digit = ch.charCodeAt(0) - 48; // or Number(ch)

      if (digit > largest) {
        secondLargest = largest;
        largest = digit;
      } else if (digit < largest && digit > secondLargest) {
        secondLargest = digit;
      }
    }
  }

  return secondLargest;
}
