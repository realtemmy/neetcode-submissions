class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();

        for (let i = 0; i < nums.length; i++) {
            if (!map.has(nums[i])) {
                map.set(nums[i], 1);
            } else {
                map.set(nums[i], map.get(nums[i]) + 1);
            }
        }

        // Now get top k
        // sort by map values
        const sorted = Array.from(map.entries()).sort((a, b) => (b[1] - a[1]));

        let topK = []

        for(let j = 0; j < k; j++){
            topK.push(sorted[j][0]);
        }

        return topK

    }
}
