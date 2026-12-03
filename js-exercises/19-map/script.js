// Exercise: map
// Goal: use map to create a NEW array by transforming each item.
// Unlike forEach, map returns a new array.

// 1. Create an array called numbers with the values: 1, 2, 3, 4, 5
const numbers = [1, 2, 3, 4, 5];


// 2. Use map to create doubledNumbers (each number times 2)
//    Print doubledNumbers to the console
const doubledNumbers = numbers.map(function (number) {
    return number * 2;
});

console.log(doubledNumbers);


// 3. Use map to create stringNumbers
//    Each item is a string like "Number: 1"
//    Print stringNumbers to the console
const stringNumbers = numbers.map(function (number) {
    return number + "Number:";
});

console.log(stringNumbers);


// 4. Use map to create numberObjects
//    Each item is an object: { original: 1, squared: 1 }
//    Print numberObjects to the console

const numberObjects = numbers.map(function (number) {
    return {
        original: number,
        squared: number * number
    };
});

console.log(numberObjects);

