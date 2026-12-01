function gcd(a, b) {
  while (b !== 0n) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  return (a / gcd(a, b)) * b;
}

function nthUglyNumber(n, a, b, c) {
  const N = BigInt(n);
  const A = BigInt(a);
  const B = BigInt(b);
  const C = BigInt(c);

  const ab = lcm(A, B);
  const bc = lcm(B, C);
  const ac = lcm(A, C);
  const abc = lcm(ab, C);

  function countUgly(x) {
    return (
      x / A +
      x / B +
      x / C -
      x / ab -
      x / bc -
      x / ac +
      x / abc
    );
  }

  // Upper bound: at worst every ugly number is a multiple of min(A, B, C)
  const minVal = A < B ? (A < C ? A : C) : (B < C ? B : C);
  let left = 1n;
  let right = N * minVal;

   while (left < right) {
    const mid = left + (right - left) / 2n;
    if (countUgly(mid) >= N) {
      right = mid;
    } else {
      left = mid + 1n;
    }
  }

  return Number(left);
}