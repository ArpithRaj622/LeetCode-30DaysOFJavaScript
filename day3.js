// To Be Or Not To Be

const expect = function(val) {
    return {
        toBe(val1) {
            if (val1 === val) {
                return true;
            } else {
                throw new Error("Not Equal");
            }
        },
        notToBe(val1) {
            if (val1 !== val) {
                return true;
            } else {
                throw new Error("Equal");
            }
        }
    }
}

console.log(expect(5).toBe(5));
console.log(expect(5).notToBe(null));