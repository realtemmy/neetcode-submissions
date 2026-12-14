class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let low = 0, high = nums.length - 1;

        while(low <= high){
            let mid = Math.ceil((high + low) / 2);
            if(nums[mid] < target){
                low = mid + 1;
            }else if(nums[mid] > target){
                high = mid - 1;
            }else{
                return mid
            }
        }

        return -1
    }
}
