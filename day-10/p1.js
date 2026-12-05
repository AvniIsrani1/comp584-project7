// Day 10: Adapter Array (1)
// count # of 1-jolt + 3-jolt differences and multiply them together

// load fs module
// https://nodejs.org/api/fs.html
const fs = require('fs');

// filepath is 1st command-line argument
// https://nodejs.org/api/process.html#processargv
const filePath = process.argv[2];

// read the contents of the file as a string (utf-8)
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const data = fs.readFileSync(filePath, 'utf8');

// remove surrounding whitespace and split the string by newlines
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const list = data.trim().split(/\r?\n/);

// convert to #s + sort in ascending order
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
const numbers = list.map(Number).sort((a, b) => a - b);

// add charging outlet (0 jolts) to beginning of list
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift
numbers.unshift(0);

// # of 1-jolt differences
let numOnes = 0;

// # of 3-jolt differences (starting at 1 jere bc built-in adapter is always +3)
let numThrees = 1;

// go through each adapter starting at index 1
for (let i = 1; i < numbers.length; i++) {

    // calc difference between current + prev joltage
    const difference = numbers[i] - numbers[i - 1];

    // increment corresponding count based on difference
    if (difference === 1) {
        numOnes++;
    }
    else if (difference === 3) {
        numThrees++;
    }
}

// print product of # of 1-jolt + 3-jolt differences
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(numOnes * numThrees);