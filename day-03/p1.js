// Day 3: Toboggan Trajectory (1)
// count how many trees are encountered when moving (right 3, down 1)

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

// get width of map (# of characters in each row)
const width = list[0].length;

// current col
let column = 0;

// # of trees encountered
let numTrees = 0;

// go through each row starting at index 1 bc we start at top-left
for (let row = 1; row < list.length; row++) {

    // move 3 cols to right
    column += 3;

    // use remainder (modulo) to wrap around when col >= width
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
    column = column % width;

    // if current position contains a tree (#), increment numTrees
    if (list[row][column] === '#') {
        numTrees++;
    }
}

// print # of trees encountered
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(numTrees);