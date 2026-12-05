// Day 4: Passport Processing (2)
// count # of passports that contain all required fields with valid values (cid is optional)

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
// map of required fields and their requirements (excluding cid)
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
const requiredFields = new Map([
    ['byr', { pattern: /^\d{4}$/, min: 1920, max: 2002 }],
    ['iyr', { pattern: /^\d{4}$/, min: 2010, max: 2020 }],
    ['eyr', { pattern: /^\d{4}$/, min: 2020, max: 2030 }],
    ['hgt', {
        pattern: /^\d+(cm|in)$/,
        cm: { min: 150, max: 193 },
        in: { min: 59, max: 76 }
    }],
    ['hcl', { pattern: /^#[0-9a-f]{6}$/ }],
    ['ecl', { colors: ['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'] }],
    ['pid', { pattern: /^\d{9}$/ }]
]);

// function to check if field value follows its requirements
function validateField(field, value, requirements) {
    // if field is missing return false
    if (value === undefined) {
        return false;
    }

    // if field has a required pattern, check if value follows it
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
    if (requirements.pattern !== undefined) {
        if (!requirements.pattern.test(value)) {
            return false;
        }
    }

    // if field is a year, check if value is between min and max (inclusive)
    if (field === 'byr' || field === 'iyr' || field === 'eyr') {

        // convert value to #
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
        const year = Number(value);

        if (year < requirements.min || year > requirements.max) {
            return false;
        }
    }

    // if field is height
    if (field === 'hgt') {

        // separate height into # and unit (last 2 characters)
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
        const height = Number(value.slice(0, -2));
        const unit = value.slice(-2);

        // min and max height based on unit (cm or in)
        const min = requirements[unit].min;
        const max = requirements[unit].max;

        // check if height is between min and max (inclusive)
        if (height < min || height > max) {
            return false;
        }
    }

    // if field is eye color, check if value is in list of valid colors
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
    if (field === 'ecl') {
        if (!requirements.colors.includes(value)) {
            return false;
        }
    }

    // if value follows all requirements, return true
    return true;
}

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

    // # of required fields present with valid values
    let numFields = 0;

    // go through each required field and its requirements
    for (const [field, requirements] of requiredFields) {

        // if field exists and has a valid value, increment numFields
        if (validateField(field, passport[field], requirements)) {
            numFields++;
        }
    }

    // if all required fields are present + valid increment # of valid passports
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/size
    if (numFields === requiredFields.size) {
        valid++;
    }
}

// print # of valid passports
// https://nodejs.org/api/console.html#consolelogdata-args
console.log(valid);