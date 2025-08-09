//Array-i tərs çevirin (built-in reverse() istifadə etmədən)//
function reverse(arr) {
    let b = [];
    let k = arr.length;
    for (let i = k - 1; i >= 0; i--) {
        b.push(arr[i]);
    }
    console.log(b)
}
