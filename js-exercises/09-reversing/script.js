// REVERSING
// reverse() changes the ORIGINAL array (in place).
// toReversed() creates a NEW array and keeps the original as it was.
// Print the original and the modified arrays to check the results.

// Array 1: use reverse()
const array1 = [1, 2, 3, 4, 5];
// Reverse array1 in place and print the result
array1.reverse();
console.log(array1);

// Array 2: use toReversed()
const array2 = ["a", "b", "c", "d", "e"];
array2.toReversed();
console.log(array2);

// Create a reversed copy of array2 and print both arrays
const array2Reversed = array2.toReversed();
console.log(array2Reversed);
