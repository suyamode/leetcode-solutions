 /**
 * @param {number[]} nums
 * @return {number}
 */
function longestMonotonicSubarray(nums) {
  if (nums.length === 0) return 0;

  let inc = 1;
  let dec = 1;
  let maxLen = 1;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) {
      inc += 1;
      dec = 1;
    } else if (nums[i] < nums[i - 1]) {
      dec += 1;
      inc = 1;
    } else {
      inc = 1;
      dec = 1;
    }

    maxLen = Math.max(maxLen, inc, dec);
  }

  return maxLen;
}

// Examples:
console.log(longestMonotonicSubarray([1, 4, 3, 3, 2])); // 2
console.log(longestMonotonicSubarray([3, 3, 3, 3]));    // 1