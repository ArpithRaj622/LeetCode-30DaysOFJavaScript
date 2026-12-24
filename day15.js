// Interval Cancellation

const cancellable = function(fn, args, t) {
    fn(...args);``
    const timer = setInterval(() => {
        fn(...args);
    }, t);

    const cancelFn = () => {
        clearInterval(timer);
    }

    return cancelFn;
};


const fn = () => {
    console.log("hello");
};
const args = [];
const t = 1000;

const cancel = cancellable(fn, args, t);

setTimeout(cancel, 10000);