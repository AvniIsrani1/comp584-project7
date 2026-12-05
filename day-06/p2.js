// Day 6: Custom Customs (2)
// calc sum of # of questions answered yes to by everyone in each group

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

// sum of # of common yes answers w/in each group
let sum = 0;

// go through each group in the list
for (let i = 0; i < list.length; i++) {
    // split group into each person's anwsres by newlines
    const group = list[i].split(/\r?\n/);

    // answers of 1st person in group
    const firstPerson = group[0];

    // go through each letter in 1st person's answers
    for (let j = 0; j < firstPerson.length; j++) {

        const letter = firstPerson[j];

        // # of people who answered yes to current question
        let numPeople = 0;

        // go through each person w/in group
        for (let k = 0; k < group.length; k++) {

            // if person's answers contain letter, increment numPeople
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
            if (group[k].includes(letter)) {
                numPeople++;
            }
        }

        // if everyone in group answered yes to curretn question increment sum
        if (numPeople === group.length) {
            sum++;
        }
    }
}

// print sum
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(sum);