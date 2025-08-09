//Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.
//Example 1:
//Input: nums = [3,0,1] Output: 2
//S=n(n+1)/2  
function findmissing(nums) {
    const maxnum = Math.max(nums);
    const k = nums.length;
    const allsum = maxnum * (maxnum + 1) / 2;
    let arrsum = 0;
    for (let i = 0; i < k; i++) {
        arrsum += nums[i];
    }
    const a = allsum - arrsum;
    return a;
}

