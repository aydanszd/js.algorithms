//Array-də yalnız cüt ədədləri qaytar//
function evennumber(arr) {
    let b = [];
    let k = arr.length;
    for (let i = 0; i < k; i++) {
        if (arr[i] % 2 == 0) {
            b.push(arr[i]);
        }
    }
    console.log(b)
}