// Exercise: find
// Goal: use find to get the FIRST item that passes a test.

// 1. Create an array called numbers with the values: 10, 20, 30, 40, 50
const numbers = [10, 20, 30, 40, 50];


// 2. Use find to get the first number greater than 25
//    Print the found number to the console

const found = numbers.find(function (number) {
    return number > 25;
});

console.log(found);


// 3. Create an array called people with these objects:
//    { name: "Alice", age: 25 }
//    { name: "Bob", age: 30 }
//    { name: "Charlie", age: 35 }
//    { name: "David", age: 40 }

const people = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 },
    { name: "David", age: 40 }
];


// 4. Use find to get the person whose name is "Charlie"
//    Print the found object to the console

const foundPerson = people.find(function (person) {
    return person.name === "Charlie";
});

console.log(foundPerson);

