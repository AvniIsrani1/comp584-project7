// Day 9: Encoding Error (2)
// find contiguous set of >= 2 #s that add to invalid # from part 1 and add smallest + largest # in that range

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

// convert each element from a string to a number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = list.map(Number);

// # of prevoius #s
const preamble = 25;

// function to find invalid # (same as part 1)
function findInvalid(numbers) {

    // go through each number after preamble
    for (let i = preamble; i < numbers.length; i++) {

        // current #
        const target = numbers[i];

        // has a valid pair been found??
        let valid = false;

        // go through previous 25 #s
        for (let j = i - preamble; j < i; j++) {

            // start at j + 1 to see remaining #s before target
            for (let k = j + 1; k < i; k++) {

                // if 2 different #s add to target
                if (numbers[j] !== numbers[k] && numbers[j] + numbers[k] === target) {
                    valid = true;
                    break; // exit
                }
            }

            // if valid pair found exit loop
            if (valid) {
                break; //exit
            }
        }

        // if no valid pair found -> return target
        if (!valid) {
            return target;
        }
    }
}

// invalid # (same as part 1)
const target = findInvalid(numbers);

// go through each # as starting point of range
for (let i = 0; i < numbers.length; i++) {

    // sum of #s w/in range
    let sum = numbers[i];

    // start at i + 1 bc range must contain >= 2 #s
    for (let j = i + 1; j < numbers.length; j++) {

        // add current # to sum
        sum += numbers[j];

        // if sum = target
        if (sum === target) {

            // get all #s w/in range (i-j inclusive)
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
            const range = numbers.slice(i, j + 1);

            // get smallest + largest #'s w/in range
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
            const min = Math.min(...range);
            const max = Math.max(...range);

            // calc encryption weakness
            const weakness = min + max;

            // print result
            // https://nodejs.org/api/console.html#consolelogdata-args
            console.log(weakness);

            // exit program
            // https://nodejs.org/api/process.html#processexitcode
            process.exit(0);
        }

        // if sum > target exit
        if (sum > target) {
            break;
        }
    }
}