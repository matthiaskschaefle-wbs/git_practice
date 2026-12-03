// Exercise: forEach
// Goal: use forEach to go through an array and do something with each item.

// 1. Create an array called numbers with the values: 1, 2, 3, 4, 5
const numbers = [1, 2, 3, 4, 5];


// 2. Use forEach to print each number to the console
// numbers.forEach(function (number) {
//     console.log(number);
// });


// 3. Create a variable sum with the value 0
//    Use forEach to add each number to sum
//    Print sum to the console
// let sum = 0;

// numbers.forEach(function (number) {
//     sum = sum + number;
// });

// console.log(sum);


// 4. Create an empty array called squaredNumbers
//    Use forEach to square each number and push it into squaredNumbers
//    Print squaredNumbers to the console

const squaredNumbers = [];

numbers.forEach(function (number) {
    squaredNumbers.push(number * number);
});

console.log(squaredNumbers);

