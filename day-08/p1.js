// Day 8: Handheld Halting (1)
// find acc value right before instruction is executed 2nd time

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

// accumulator value
let accumulator = 0;

// index of current instruction
let index = 0;

// set of indexes of instructions already executed
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
const seen = new Set();

// continue until we reach an instruction that was already executed or end of list
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
while (index >= 0 && index < list.length && !seen.has(index)) {

    // add current instruction's index to set
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
    seen.add(index);

    // split instruction into operation + argument
    const [operation, argument] = list[index].split(' ');

    // convert argument to #
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
    const num = Number(argument);

    // acc (accumulator) i.e. add num to accumulator + move to next instruction
    if (operation === 'acc') {
        accumulator += num;
        index++;
    }

    // jmp (jump) i.e. move to instruction at given offset
    else if (operation === 'jmp') {
        index += num;
    }

    // nop (no operation) i.e. move to next instruction
    else if (operation === 'nop') {
        index++;
    }
}

// print accumulator value
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(accumulator);