// Day 2: Password Philosophy (1)
// count how many passwords follow their respective policies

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

// keep track of # of valid passwords
let valid = 0;

// go through each line in the list
for (let i = 0; i < list.length; i++) {

    // split line into policy and password
    const [policy, password] = list[i].split(': ');

    // split policy into range and letter
    const [range, letter] = policy.split(' ');

    // split range into min and max and convert to #s
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
    const [min, max] = range.split('-').map(Number);

    // keep track of # of times letter appears in password
    let count = 0;

    // go through each character in password
    for (let j = 0; j < password.length; j++) {

        // if character matches letter increment count
        if (password[j] === letter) {
            count++;
        }
    }

    // if count is between min and max (inclusive), increment # of valid passwords
    if (count >= min && count <= max) {
        valid++;
    }
}

// print # of valid passwords
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(valid);