// Creating and Using Objects | Lesson 2
// Practice: Create a Calculator

function getAbsoluteValue(number) {
    return Math.abs(number);
}

function calculatePower(base, exponent) {
    return Math.pow(base, exponent);
}

function findSquareRoot(number) {
    return Math.sqrt(number);
}

function findMaximum(numbers) {
    let maximum = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > maximum) {
            maximum = numbers[i];
        }
    }

    return maximum;
}

function findMinimum(numbers) {
    let minimum = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < minimum) {
            minimum = numbers[i];
        }
    }

    return minimum;
}

function generateRandomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function roundToDecimalPlaces(number, decimalPlaces) {
    let factor = Math.pow(10, decimalPlaces);
    return Math.round(number * factor) / factor;
}

// Tests required by the assignment

console.log("Absolute value of -45.67:");
console.log(getAbsoluteValue(-45.67));

console.log("5 raised to the power of 3:");
console.log(calculatePower(5, 3));

console.log("Square root of 144:");
console.log(findSquareRoot(144));

let numbers = [3, 78, -12, 0.5, 27];

console.log("Largest value from [3, 78, -12, 0.5, 27]:");
console.log(findMaximum(numbers));

console.log("Smallest value from [3, 78, -12, 0.5, 27]:");
console.log(findMinimum(numbers));

console.log("Random number between 1 and 50:");
console.log(generateRandomInteger(1, 50));

console.log("23.67891 rounded to 2 decimal places:");
console.log(roundToDecimalPlaces(23.67891, 2));
