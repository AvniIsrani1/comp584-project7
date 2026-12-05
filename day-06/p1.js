// Day 6: Custom Customs (1)
// calc sum of # of unique questions answered yes to by each group

// load fs module
// https://nodejs.org/api/fs.html
const fs = require('fs');

// filepath is 1st command-line argument
// https://nodejs.org/api/process.html#processargv
const filePath = process.argv[2];

// read the contents of the file as a string (utf-8)
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const data = fs.readFileSync(filePath, 'utf8');

// remove surrounding whitespace and split groups by blank lines
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const list = data.trim().split(/\r?\n\r?\n/);

// sum of # of unique yes answers w/in each group
let sum = 0;

// go through each group in the list
for (let i = 0; i < list.length; i++) {

    // remove newlines w/in group
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
    const group = list[i].replace(/\r?\n/g, '');

    // convert group to set to remove duplicate letters
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
    const answers = new Set(group);

    // add # of unique yes answers to sum
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size
    sum += answers.size;
}

// print sum
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(sum);