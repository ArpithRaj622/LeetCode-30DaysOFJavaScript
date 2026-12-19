// Memoize

function memoize(fn) {
    let cache = {};

    return function(...args) {
        let key = JSON.stringify(args);
        if(key in cache) {
            return cache[key];
        } else {
            let result = fn(...args);
            cache[key] = result;
            return result;
        }
    }
}


let callCount = 0;
const memoizedAdd = memoize((a,b) => {
    callCount++;
    return a + b;
});

console.log(memoizedAdd(2, 3));
console.log(memoizedAdd(2, 3));
console.log(memoizedAdd(3, 2));
console.log(memoizedAdd(3, 2));

console.log("Call count : ", callCount);