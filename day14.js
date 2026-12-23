// Timeout Cancellation

const cancellable = function(fn, args, t) {
    const cancelFn = function() {
        clearTimeout(timer);
    }

    const timer = setTimeout(() => {
        result.push(fn(...args));
    }, t)

    return cancelFn;
};

const result = [];
const fn = (x) => x * 5;
const args = [2];
const t = 3000;

const cancelFn = cancellable(fn, args, t);
setTimeout(() => {
    cancelFn();
    console.log(result);
}, 2000);

const cancelFn2 = cancellable(fn, args, t);
setTimeout(() => {
    cancelFn2();
    console.log(result);
}, 4000);
