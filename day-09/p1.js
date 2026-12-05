// Day 9: Encoding Error (1)
// find 1st # that isn't sum of 2 different #s in prev 25 #s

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

// convert each element from a string to a number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = list.map(Number);

// # of prevoius #s
const preamble = 25;

// go through each number after preamble
for (let i = preamble; i < numbers.length; i++) {

    // current #
    const target = numbers[i];

    // has a valid pair been found??
    let valid = false;

    // go through previous 25 #s
    for (let j = i - preamble; j < i; j++) {

        // start at j + 1 to see remaining #s before target
        for (let k = j + 1; k < i; k++) {

            // if 2 different #s add to target
            if (numbers[j] !== numbers[k] && numbers[j] + numbers[k] === target) {
                valid = true;
                break; // exit
            }
        }

        // if valid pair found exit loop
        if (valid) {
            break; //exit
        }
    }

    // if no valid pair found -> print target + exit loop
    if (!valid) {

        // https://nodejs.org/api/console.html#consolelogdata-args
        console.log(target);
        break;
    }
}