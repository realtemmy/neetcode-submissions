class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let l = 0,
            r = nums.length - 1,
            map = new Map()

        for (let i = 0; i < nums.length; i++){
            if(!map.has(nums[i])){
                map.set(target - nums[i], i)
            }else{
                let j = map.get(nums[i]);
                return [j, i]
            }
        }
    }
}
