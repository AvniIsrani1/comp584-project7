// Day 3: Toboggan Trajectory (2)
// count # of trees encountered for each slope and multiply results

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

// function to calc # of trees encountered for given slope (right, down)
function countTrees(right, down) {

    // current col
    let column = 0;

    // # of trees encountered
    let numTrees = 0;

    // go through rows in increments of down bc we start at top-left
    for (let row = down; row < list.length; row += down) {

        // move right # of cols
        column += right;

        // use remainder (modulo) to wrap around when col >= width
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
        column = column % width;

        // if current position contains a tree (#) increment numTrees
        if (list[row][column] === '#') {
            numTrees++;
        }
    }

    // return # of trees encountered
    return numTrees;
}

// calc # of trees encountered for each slope
const slope1 = countTrees(1, 1);
const slope2 = countTrees(3, 1);
const slope3 = countTrees(5, 1);
const slope4 = countTrees(7, 1);
const slope5 = countTrees(1, 2);

// calc product of results from all 5 slopes
const product = slope1 * slope2 * slope3 * slope4 * slope5;

// print result
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(product);