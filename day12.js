// Add Two Promises

const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(2);
    }, 2000);
});

const promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(5);
    },3000);
});

async function addTwoPromises(promise1, promise2) {
    const result1 = await promise1;
    const result2 = await promise2;

    return (result1 + result2);
}

addTwoPromises(promise1, promise2)
    .then((result) => {
        console.log(result);
    });