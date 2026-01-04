const {readFileSync, writeFileSync, read} = require('fs');
const { name, age, greet , greets , fruits } = require('./2-test');

const first = readFileSync('./subfolder/1-test.txt', 'utf8');
const second = readFileSync('./subfolder/2-test.txt', 'utf8');

console.log(first, second);

console.log(`Hi I am ${name}, I'm ${age} years old.`);

greet();

greets();

writeFileSync('./subfolder/3-test.txt', 
    `${first} ${second}`,
)