// Day 10: Adapter Array (2)
// find total # of distinct arrangements connecting charging outlet to device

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

// built-in adapter (highest joltage + 3)
const device = numbers[numbers.length - 1] + 3;

// add built-in adapter to end of list
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
numbers.push(device);

// map of joltage ratings + # of ways to reach each rating
// start with 1 way to reach charging outlet (0 jolts)
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
const ways = new Map([[0, 1]]);

// go through each adapter
for (let i = 0; i < numbers.length; i++) {

    // current joltage
    const joltage = numbers[i];

    // add # of ways to reach adapters 1, 2, or 3 jolts lower (0 if missing)
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR
    const total = (ways.get(joltage - 1) || 0) + (ways.get(joltage - 2) || 0) + (ways.get(joltage - 3) || 0);

    // store # of ways to reach current joltage
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set
    ways.set(joltage, total);
}

// print total # of ways to reach device
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(ways.get(device));