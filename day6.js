// Filter Elements from Array - without using Array.filter method

const filter = function(arr, fn) {
    let filteredArr = [];
    for(let i = 0; i < arr.length; i++) {
        if(fn(arr[i], i)) {
            filteredArr.push(arr[i]);
        }
    }
    return filteredArr;
}

function greaterThan10(element, index) {
    return element > 10;
}

function lessThan20(element, index) {
    return element < 20;
}

const arr = [0, 10, 20, 30];

console.log(filter(arr, greaterThan10));
console.log(filter(arr, lessThan20));