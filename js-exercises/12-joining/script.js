// JOINING
// Use join to create different strings from the array elements.
// Print the original array and the resulting strings.

const array = ["apple", "banana", "cherry", "date"];

// Default delimiter (comma)
console.log(array.join());
// Using dash as delimiter
console.log(array.join("-"));
// Using space as delimiter
console.log(array.join(" "));
// Using " and " as delimiter
console.log(array.join(" and "));
// Without any delimiter
console.log(array.join(""));