// Array-də təkrarlanan elementləri silin//
//includes true,false
function deletelement(arr) {
    let newelement = [];
    let k = arr.length;
    for (let i = 0; i < k; i++) {
        if (newelement.includes(arr[i]) == false) {
            newelement.push(arr[i]);
        }
    }
    console.log(newelement);
}