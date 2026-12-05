// Day 4: Passport Processing (1)
// count # of passports that contain all required fields (cid is optional)

// load fs module
// https://nodejs.org/api/fs.html
const fs = require('fs');

// filepath is 1st command-line argument
// https://nodejs.org/api/process.html#processargv
const filePath = process.argv[2];

// read the contents of the file as a string (utf-8)
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const data = fs.readFileSync(filePath, 'utf8');

// remove surrounding whitespace and split passports by blank lines
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const list = data.trim().split(/\r?\n\r?\n/);

// all possible fields: byr (Birth Year), iyr (Issue Year), eyr (Expiration Year), hgt (Height), hcl (Hair Color), ecl (Eye Color), pid (Passport ID), cid (Country ID)
// required fields (excluding cid)
const requiredFields = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];

// # of valid passports
let valid = 0;

// go through each passport in the list
for (let i = 0; i < list.length; i++) {

    // split passport into key:value pairs by whitespace
    const pairs = list[i].split(/\s+/);

    // object containing fields and their values
    const passport = {};

    // go through each key:value pair
    for (let j = 0; j < pairs.length; j++) {

        // split pair into key and value
        const [key, value] = pairs[j].split(':');

        // add field and its value to passport object
        passport[key] = value;
    }

    // # of required fields present
    let numFields = 0;

    // go through each required field
    for (let j = 0; j < requiredFields.length; j++) {

        // if field exists in passport, increment numFields
        if (passport[requiredFields[j]] !== undefined) {
            numFields++;
        }
    }

    // if all required fields are present, increment # of valid passports
    if (numFields === requiredFields.length) {
        valid++;
    }
}

// print # of valid passports
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(valid);