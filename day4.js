// Counter II

const createCounter = function(init) {
    const n = init;
    const obj = {
        increment() {
            return ++init;
        },
        decrement() {
            return --init;
        },
        reset() {
            return init = n;
        }
    };
    return obj;
}

const counter = createCounter(5);

console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.decrement());
console.log(counter.reset());