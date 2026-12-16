// Function Composition

const compose = function(functions) {
    
    return function(x) {
        let n = x;
        for(let i = functions.length - 1; i >= 0; i--) {
            n = functions[i](n);
        }
        return n;
    }
};


const fn = compose([x => x + 1, x => 2 * x]);
console.log(fn(4));

const fn2 = compose([x => 10 * x, x => 10 * x, x => 10 * x]);
console.log(fn2(1));