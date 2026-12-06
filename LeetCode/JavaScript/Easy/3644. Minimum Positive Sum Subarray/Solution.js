/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
function minimumSumSubarray(nums, l, r) {
  const n = nums.length;
  const pref = new Array(n + 1).fill(0);

  for (let idx = 0; idx < n; idx++) {
    pref[idx + 1] = pref[idx] + nums[idx];
  }

  // Sorted array of prefix sums currently inside [max(0, j - r), j - l]
  const win = [];
  let ans = Infinity;

  // Returns first index in `win` where win[idx] >= target
  const lowerBound = (target) => {
    let lo = 0;
    let hi = win.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (win[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  for (let j = l; j <= n; j++) {
    // Insert pref[j - l] into sorted window
    const toAdd = pref[j - l];
    win.splice(lowerBound(toAdd), 0, toAdd);

    // Remove pref[j - r - 1] once it slides out of the window
    if (j - r - 1 >= 0) {
      const toRemove = pref[j - r - 1];
      win.splice(lowerBound(toRemove), 1);
    }

    // Find the largest prefix sum strictly less than pref[j]
    const pos = lowerBound(pref[j]);
    if (pos > 0) {
      const candidate = pref[j] - win[pos - 1];
      if (candidate < ans) {
        ans = candidate;
      }
    }
  }

  return ans === Infinity ? -1 : ans;
}