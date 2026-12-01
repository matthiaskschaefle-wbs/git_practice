// LOOPS IN ARRAYS
// 1. Create an array called numberArray with: 10, 20, 30, 40, 50
const NumberArray = [10, 20, 30, 40, 50];
console.log(NumberArray);
// 2. Use a for loop to print each value.
for (let i = 0; i < NumberArray.length; i++) {
    console.log(NumberArray[i]);
}
// 3. Use a for...of loop to print each value.
for (let number of NumberArray) {
    console.log(number);
}   