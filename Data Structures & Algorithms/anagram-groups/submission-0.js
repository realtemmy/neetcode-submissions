class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map();

        for (let word of strs) {
            const spaces = Array(26).fill(0);

            for (let letter of word) {
                let xs = letter.charCodeAt(0) - "a".charCodeAt(0);
                spaces[xs]++;
            }

            const key = spaces.join(",");

            if (map.has(key)) {
                map.get(key).push(word);
            } else {
                map.set(key, []);
                map.get(key).push(word);
            }
        }

        return Array.from(map.values());
    }
}
