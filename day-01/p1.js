// Day 1: Report Repair (1)
// find 2 #s that sum to 2020 and multiply them together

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
const list = data.trim().split('\n');

// convert each element from a string to a number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = list.map(Number);

// go through each number in the list
for (let i = 0; i < numbers.length; i++) {

    // start at i + 1 to see remaining elements in list
    for (let j = i + 1; j < numbers.length; j++) {

        // if they add to 2020
        if (numbers[i] + numbers[j] === 2020) {

            // calc product of the 2 numbers
            const product = numbers[i] * numbers[j];

            // print result
            // https://nodejs.org/api/console.html#consolelogdata-args
            console.log(product);
        }
    }
}