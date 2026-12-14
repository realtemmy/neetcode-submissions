class MinStack {
    stack: number[] = [];
    minStack: number[] = [];
    constructor(initialValues: number[] = []) {
        for (const val of initialValues) {
            this.push(val);
        }
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack = [...this.stack, val];

        if (this.minStack.length === 0 || val <= this.minStack[this.minStack.length - 1]) {
            this.minStack.push(val);
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        const popped = this.stack.pop();
        if (popped === undefined || popped === this.minStack[this.minStack.length - 1]) {
            this.minStack.pop();
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minStack[this.minStack.length - 1];
    }
}
