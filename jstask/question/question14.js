//Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.You must implement a solution with a linear runtime complexity and use only constant extra space.
//Example 1:
//Input: nums = [2,2,1]
//Output: 1
function uniquelement(nums) {
    const count = [];
    const result = [];
    for (let x of nums) {
        if (count[x]) {
            count[x] += 1;//tekrar sayı//
        } else {
            count[x] = 1
        }
    }
    for (let x in count) {
        if (count[x] == 1) {
            result.push(x);
        }
    }
    return result;
}