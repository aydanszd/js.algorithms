//. Array-də ən böyük elementi tapın//
function maxelement(arr) {
    let max = arr[0];
    let k = arr.length;
    for (let i = 1; i < k; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    console.log(max); 
}