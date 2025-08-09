//Object-də yalnız rəqəm olan dəyərlərin cəmini tap
function number(obj) {
    let sum = 0;
    for (let key in obj) {
        if (typeof obj[key] == "number") {
            sum = sum + obj[key];
        }
    }
    console.log(sum);
}
