// Create Hello World Function

const createHelloWorld = function() {
    return function(...args) {
        return "Hello World";
    }
}

const f = createHelloWorld();
console.log(f(10, "f", 7));