class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let pre = 1,
            prefix = [];

        for (let i = 0; i < nums.length; i++) {
            if (i === 0) {
                prefix[i] = pre;
            } else {
                pre = nums[i - 1] * pre;
                prefix[i] = pre;
            }
        }

        let post = 1,
            suffix = [];
        for (let j = nums.length - 1; j >= 0; j--) {
            if (j === nums.length - 1) {
                suffix[j] = post;
            } else {
                post = nums[j + 1] * post;
                suffix[j] = post;
            }
        }

        for (let a = 0; a < nums.length; a++) {
            nums[a] = prefix[a] * suffix[a];
        }

        return nums;
    }
}
