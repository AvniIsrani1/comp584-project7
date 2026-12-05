// Day 5: Binary Boarding (1)
// find highest seat ID from list of boarding passes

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

// function to calc seat ID for given boarding pass
function getSeatID(pass) {

    // 128 possible rows (0-127)
    let minRow = 0;
    let maxRow = 127;

    // 8 possible cols (0-7)
    let minCol = 0;
    let maxCol = 7;

    // go through 1st 7 characters to idetnify row
    for (let i = 0; i < 7; i++) {

        // calc midpoint of remaining rows (rounding down)
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor
        const midpoint = Math.floor((minRow + maxRow) / 2);

        // F (front) i.e. keep lower half of rows
        if (pass[i] === 'F') {
            maxRow = midpoint;
        }

        // B (back) i.e keep upper half of rows
        else if (pass[i] === 'B') {
            minRow = midpoint + 1;
        }
    }

    // go through last 3 characters to determine col
    for (let i = 7; i < 10; i++) {

        // calc midpoint of remaining cols (round down)
        const midpoint = Math.floor((minCol + maxCol) / 2);

        // L (left) i.e. keep lower half of cols
        if (pass[i] === 'L') {
            maxCol = midpoint;
        }

        // R (right) i.e. keep upper half of cols
        else if (pass[i] === 'R') {
            minCol = midpoint + 1;
        }
    }

    // calc seat ID (row * 8 + col)
    const seatID = minRow * 8 + minCol;

    return seatID;
}

// highest seat ID
let highestID = 0;

// go through each boarding pass in the list
for (let i = 0; i < list.length; i++) {

    // calc seat ID for current boarding pass
    const seatID = getSeatID(list[i]);

    // if current seat ID > highestID update highestID
    if (seatID > highestID) {
        highestID = seatID;
    }
}

// print highest seat ID
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(highestID);