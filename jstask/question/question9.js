//Array elementlərini cüt və tək olaraq qruplaşdır
function delet(arr) {
    let even = [];
    let odd = [];
    let k = arr.length;
    for (let i = 0; i < k; i++) {
        if (arr[i] % 2 == 0) {
            even.push(arr[i]);
        } else {
            odd.push(arr[i]);
        }
        console.log(even);
        console.log(odd);
    }
}