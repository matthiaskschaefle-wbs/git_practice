// BONUS: LOOPS (count animals in a zoo)
// 1. Use a for loop to count the total number of animals.
const animals = ["lion", "tiger", "bear", "giraffe", "zebra", "monkey"];
let totalAnimals = 0;
for (let i = 0; i < animals.length; i++) {
    totalAnimals++;
}
console.log(totalAnimals);
// 2. Use a while loop to count animals whose names have 5 or more letters.
// Tip: a string also has .length
let i = 0;
while (i < animals.length) {
    if (animals[i].length >= 5) {
        totalAnimals++;
    }
    i++;
}
console.log(totalAnimals);

// 3. Use a do...while loop to count animals until you find
let i = 0;
do {
    if (animals[i].startsWith("m")) {
        totalAnimals++;
        break;
    }
    i++;
} while (i < animals.length);
console.log(totalAnimals);
//    an animal whose name starts with "m".

const animals = ["lion", "tiger", "bear", "giraffe", "zebra", "monkey"];
