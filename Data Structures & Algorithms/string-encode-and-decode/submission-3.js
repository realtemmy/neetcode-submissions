class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let string = "";

        for (let i = 0; i < strs.length; i++) {
            const len = strs[i].length;
            string += len + "#" + strs[i];
        }

        return string;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const strs = [];
        let i = 0;
        // 5#Hello5#World
        while (i < str.length) {
            let j = i;

            while (str[j] !== "#") {
                j++;
            }

            const len = Number(str.slice(i, j));

            j++

            strs.push(str.slice(j, j + len));

            i = j + len;
        }

        return strs;
    }
}
