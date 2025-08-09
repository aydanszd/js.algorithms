// Verilmiş array-in bütün elementlərinin cəmini tapın//
function arrayTotal(arr) {
    let a = 0;
    let k = arr.length;
    for (let i = 0; i < k; i++) {
        a = a + arr[i];
    }
    console.log(a);
}
