const name = 'Roven';
const age = 24;

module.exports = { name, age };

module.exports.greet = function greet() {
        setInterval(() => {
            console.log("Hello World");   
        }, 1000);
}

module.exports.greets = function greet() {
    setTimeout(() => {
        console.log("Hello World");   
    }, 2000);
}

const fruits = ['apple', 'banana', 'mango'];
module.exports.fruits = fruits;
