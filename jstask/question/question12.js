//Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.
//Input: nums = [0,1,0,3,12] Output: [1,3,12,0,0]
function addtoend(arr, value) {
    let k = arr.length;
    let frontarr = 0;
    for (let i = 0; i < k; i++) {
        if (arr[i] !== value) {
            arr[frontarr] = arr[i];
            frontarr++;           //[1,3,12]   
        }
    }
    for (let i = frontarr; i < k; i++) {
        arr[i] = value   //[1,3,12,0,0]
    }
    console.log(arr);
}
/////????///