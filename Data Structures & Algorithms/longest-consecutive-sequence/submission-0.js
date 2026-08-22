class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums),
            maxL = 0;

        for (let i = 0; i < nums.length; i++) {
            if(!set.has(nums[i] - 1)){
                let num = nums[i], len = 0;
                while(set.has(num + len)){
                    len++
                }

                maxL = Math.max(maxL, len);
            }
        }

        return maxL;
    }
}
