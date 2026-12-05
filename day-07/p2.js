// Day 7: Handy Haversacks (2)
// count total # of bags contained w/in shiny gold bag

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

// map of bag colors and their contents
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
const rules = new Map();

// go through each rule in the list
for (let i = 0; i < list.length; i++) {

    // split rule into outer bag color and its contents
    const [color, contents] = list[i].split(' bags contain ');

    // list of bags contained w/in outer bag
    const bags = [];

    // if outer bag contians other bags
    if (contents !== 'no other bags.') {

        // split contents into individual bag types
        const innerBags = contents.split(', ');

        // go through each inner bag
        for (let j = 0; j < innerBags.length; j++) {

            // extract quantity + color of inner bag
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
            const match = innerBags[j].match(/(\d+) (.+?) bags?\.?$/);

            // add quantity (as #) + color to list of bags
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
            bags.push({ quantity: Number(match[1]), color: match[2] });
        }
    }

    // add outer bag color + list of its inner bags to map
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set
    rules.set(color, bags);
}

// recursive function to calc # of bags contained w/in given bag
function countBags(color) {

    // list of bags contained w/in given bag
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
    const bags = rules.get(color);

    // total # of bags contained w/in given bag
    let numBags = 0;

    // go through each inner bag
    for (let i = 0; i < bags.length; i++) {

        // quantity of current inner bag
        const quantity = bags[i].quantity;

        // recursively calc # of bags contained w/in current inner bag
        const innerCount = countBags(bags[i].color);

        // add quantity of inner bag + quantity * # of bags w/in it
        numBags += quantity + quantity * innerCount;
    }

    // return total # of bags (0 if bag is empty)
    return numBags;
}

// calc # of bags contained w/in shiny gold bag
const numBags = countBags('shiny gold');

// print # of bags
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(numBags);