// Day 2: Password Philosophy (2)
// count how many passwords contain given letter in 1 of the 2 positions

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

// go through each line in the listay
for (let i = 0; i < list.length; i++) {

    // split line into policy and password
    const [policy, password] = list[i].split(': ');

    // split policy into range and letter
    const [range, letter] = policy.split(' ');

    // split range into 2 positions and convert to #s
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
    const [position1, position2] = range.split('-').map(Number);

    // keep track of # of positions that contain letter
    let count = 0;

    // subtract 1 from each position bc index starts at 0
    // if letter is in 1st position increment count
    if (password[position1 - 1] === letter) {
        count++;
    }

    // if letter is in 2nd position increment count
    if (password[position2 - 1] === letter) {
        count++;
    }

    // if only 1 of the 2 positions matches letter, increment # of valid passwords
    if (count === 1) {
        valid++;
    }
}

// print # of valid passwords
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(valid);