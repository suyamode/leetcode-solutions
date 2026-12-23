/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestInteger = function(nums, k) {
    const n = nums.length;
    const subarrayCount = new Map();

    // Slide a window of size k over nums
    for (let i = 0; i <= n - k; i++) {
        // Use a Set so duplicates inside the same window only count once
        const windowSet = new Set(nums.slice(i, i + k));

        for (const num of windowSet) {
            subarrayCount.set(num, (subarrayCount.get(num) || 0) + 1);
        }
    }

    let ans = -1;
    for (const [num, count] of subarrayCount.entries()) {
        if (count === 1 && num > ans) {
            ans = num;
        }
    }

    return ans;
};
