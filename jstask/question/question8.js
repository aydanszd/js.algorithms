//İki array-in ümumi elementlərini tapın//
//0=false 1=true -1=null
function commonElements(arr1, arr2) {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        let item = arr1[i];

        let inSecondArray = arr2.indexOf(item) !== -1;//item in arr2?

        let notInResult = result.indexOf(item) === -1;//item in result?

        if (arr2.indexOf(item) !== -1 && result.indexOf(item) === -1) {
            result.push(item);
        }
    }
    return result;
}
