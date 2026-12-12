// Apply Transform Over Each Element - without Array.map method

const map = function(arr, fn) {
    const newArray = [];
    for (let i = 0; i < arr.length; i++) {
        newArray[i] = fn(arr[i], i);
    }
    return newArray;
}

function double(element, index) {
    return element * 2;
}

function multiplyByIndex(element, index) {
    return element * index;
}

const arr = [1,2,3];

console.log(map(arr, double));
console.log(map(arr, multiplyByIndex));