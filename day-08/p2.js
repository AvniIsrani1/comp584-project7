// Day 8: Handheld Halting (2)
// find acc value after fixing 1 corrupted instruction so program terminates normally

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

// function to run program + check if it terminates normally
function run(list) {

    // accumulator value
    let accumulator = 0;

    // index of current instruction
    let index = 0;

    // set of indexes of instructions already executed
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
    const seen = new Set();

    // continue until we reach an instruction that was already executed or go outside list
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

    // if index = length of list then program terminated normally
    if (index === list.length) {
        return accumulator;
    }

    // program did not terminate normally
    return null;
}

// go through each instruction in the list
for (let i = 0; i < list.length; i++) {

    // split instruction into operation + argument
    const [operation, argument] = list[i].split(' ');

    // skip acc instructions bc they aren't corrupted
    if (operation === 'acc') {
        continue;
    }

    // copy list so original instructions aren't modified
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
    const modifiedList = list.slice();

    // change jmp to nop
    if (operation === 'jmp') {
        modifiedList[i] = 'nop ' + argument;
    }

    // change nop to jmp
    else if (operation === 'nop') {
        modifiedList[i] = 'jmp ' + argument;
    }

    // run program with modified instruction
    const result = run(modifiedList);

    // if program terminated normally print result + exit loop
    if (result !== null) {

        // https://nodejs.org/api/console.html#consolelogdata-args
        console.log(result);
        break;
    }
}