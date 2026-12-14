class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack = [];
        const alternate = {
            "(": ")",
            "{": "}",
            "[": "]"
        };
        if(s.length < 1) return true;
        
        for(let i = 0; i < s.length; i++){
            if(alternate[s[i]]){
                stack.push(alternate[s[i]]);
            }else{
                // MAke sure what I'm removing from the end === current element
                const lastEl = stack.pop();
                if(lastEl !== s[i]) return false;
            }
        }

        return stack.length === 0;
    }
}
