class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let stack = []
        let result = Array(temperatures.length).fill(0);
        for (let i = 0; i < temperatures.length; i++) {
            while(
                temperatures[i] > temperatures[stack[stack.length - 1]] &&
                stack.length > 0
            ) {
                const prevIndex = stack.pop()!;

                result[prevIndex] = i - prevIndex;
            }
            stack.push(i)
        }
        return result;
    }
}
