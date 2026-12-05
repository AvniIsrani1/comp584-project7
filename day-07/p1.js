// Day 7: Handy Haversacks (1)
// count # of bag colors that can contain >= 1 shiny gold bag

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

// recursive function to check if given bag can contain shiny gold bag
function containsGold(color) {

    // list of bags contained w/in given bag
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
    const bags = rules.get(color);

    // go through each inner bag
    for (let i = 0; i < bags.length; i++) {

        // if inner bag is shiny gold or recursively contains shiny gold -> return true
        if (bags[i].color === 'shiny gold' || containsGold(bags[i].color)) {
            return true;
        }
    }

    // no shiny gold bag found
    return false;
}

// # of bag colors that can contain shiny gold bag
let numColors = 0;

// go through each bag color in map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/keys
for (const color of rules.keys()) {

    // if bag isn't shiny gold but can contain shiny gold increment numColors
    if (color !== 'shiny gold' && containsGold(color)) {
        numColors++;
    }
}

// print # of bag colors
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(numColors);