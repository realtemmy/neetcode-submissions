class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const result = [];
        nums.sort((a, b) => a - b);
        // [-4, -1, -1, 0, 1, 2]

        for (let i = 0; i < nums.length; i++) {
            let left = i + 1,
                right = nums.length - 1;
            if (i > 0 && nums[i] === nums[i - 1]) continue;
            while (left < right) {
                if (nums[i] + nums[left] + nums[right] === 0) {
                    console.log("Matches: ", [nums[i], nums[left], nums[right]]);
                    result.push([nums[i], nums[left], nums[right]]);

                    while (nums[left] === nums[left + 1]) left++;
                    while (nums[right] === nums[right - 1]) right--;

                    left++;
                    right--;
                } else if (nums[i] + nums[left] + nums[right] < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return result;
    }
}
