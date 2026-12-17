// Return Length of Arguments Passed

const argumentsLength = function(...args) {
    return args.length;
}



console.log(argumentsLength(1,2,3));
console.log(argumentsLength(5));
console.log(argumentsLength({}, null, "3"));