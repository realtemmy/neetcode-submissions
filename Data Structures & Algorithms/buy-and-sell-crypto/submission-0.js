class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */

    maxProfit(prices) {
        let min = prices[0], maxProfit = 0
        for(let i = 0; i < prices.length; i++){
            if(prices[i] > 0 && prices[i] > min){
                maxProfit = Math.max(maxProfit, prices[i] - min)
            }

            min = Math.min(min, prices[i]);
        }

        return maxProfit;
    }
}
