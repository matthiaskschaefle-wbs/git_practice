// SPLICING
// splice(start, deleteCount, item1, item2, ...) changes the ORIGINAL array.
// toSpliced(start, deleteCount, item1, item2, ...) creates a NEW array.
// Print the original and the modified arrays to check the results.

// Array 1: use splice()
const array1 = [10, 20, 30, 40, 50];
array1.splice(2, 1, 35, 36);
// Remove the element at index 2 and add 35 and 36, then print the result
console.log(array1);
// Array 2: use toSpliced()
const array2 = ["x", "y", "z"];
array2.toSpliced(1, 1, "b", "c");
console.log(array2);
// Remove the element at index 1 and add "b" and "c" in a copy, then print both arrays
const array2Spliced = array2.toSpliced(1, 1, "b", "c");
console.log(array2Spliced); 
