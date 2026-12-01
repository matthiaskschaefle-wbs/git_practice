// INITIALISATION
// 1. Create an array called myArray with these values in order:
const myArray = [42, "Hello, world!", true, 3.14, "JavaScript"];
console.log(myArray);
//    42, "Hello, world!", true, 3.14, "JavaScript"
// 2. Print the array with console.log.
// 3. Access and print each element individually using its index.
console.log(myArray[0]);
console.log(myArray[1]);
console.log(myArray[2]);
console.log(myArray[3]);
console.log(myArray[4]);
for (let i = 0; i < myArray.length; i++) {
    console.log(myArray[i]);
}

myArray[1] = "Changed value";
console.log(myArray);
//    Bonus: use a for loop!
// 4. Change the second element (index 1) to "Changed value"
//    and print the array again.
