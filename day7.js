// Array Reduce Transformation - without using Array.reduce method

const reduce = function(nums, fn, init) {
    let total = init;
    for(let i = 0; i < nums.length; i++) {
        total = fn(total, nums[i]);
    }
    return total;
}

const nums = [1,2,3,4];

function sum(accum, curr) {
    return accum + curr;
}

function multiply(accum, curr) {
    return accum * curr;
}

console.log(reduce(nums, sum, 0));
console.log(reduce(nums, multiply, 1));