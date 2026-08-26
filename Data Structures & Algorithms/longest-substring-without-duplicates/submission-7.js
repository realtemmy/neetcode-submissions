class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const map = new Map();
        let left = 0,
            maxL = 0;

        for (let right = 0; right < s.length; right++) {
            if (!map.has(s[right])) {
                map.set(s[right], right);
            } else {
                left = Math.max(left, map.get(s[right]) + 1);
                map.set(s[right], right);
            }

            maxL = Math.max(maxL, right - left + 1);
        }

        return maxL;
    }
}
