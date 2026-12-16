class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const stack: number[] = [];
        for(let i = 0; i < tokens.length; i++){
            if(tokens[i] === "+" || tokens[i] === "-" || tokens[i] === "*" || tokens[i] === "/"){
                const right = stack.pop(), left = stack.pop();
                let result: number;
                // const result = Math.ceil(right tokens[i] left)
                switch (tokens[i]){
                    case "+":
                        result = left + right;
                        break
                    case "-":
                        result = left - right;
                        break
                    case "/":
                        result = Math.trunc(left / right);
                        break
                    case "*":
                        result = left * right
                        break

                }
                stack.push(result);
            }else{
                stack.push(Number(tokens[i]));
            }
        }

        return stack[0];
    }
}
