class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const m = matrix.length;
        const n = matrix[0].length;
        let left = 0;
        let right = m * n - 1;

        while (left <= right) {
            let mid = Math.floor((left + right) / 2);
            const midValue = matrix[Math.floor(mid / n)][mid % n];
            if (target == midValue) {
                return true;
            } else if (target > midValue) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return false;
    }
}
