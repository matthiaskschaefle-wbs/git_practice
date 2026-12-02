// DESTRUCTURING

// Initial array
const fruits = ["apple", "banana", "cherry", "date"];

// Initial object
const person = {
  name: "John Doe",
  age: 30,
  address: {
    city: "New York",
    zip: "10001",
  },
};

// 1. Simple array destructuring:
//    Extract the first two elements of fruits into fruit1 and fruit2.
// const [fruit1, fruit2] = fruits;
// console.log(fruit1, fruit2); // apple banana

// 2. Skipping elements in array destructuring:
//    Extract the first and third elements of fruits, skipping the second.
const [fruit1, , fruit3] = fruits;
console.log(fruit1, fruit3); // apple cherry

// 3. Simple object destructuring:
//    Extract the name and age properties from person.
const { name, age } = person;
console.log(name, age); // John Doe 30
// 4. Nested object destructuring:
//    Extract the city from the address property of person.
const { address: { city } } = person;
console.log(city); // New York

// 5. Destructuring in function parameters:
//    Modify displayPerson to destructure name and age directly in the parameters.
function displayPerson({ name, age }) {
  console.log(`Name: ${name}`, `Age: ${age}`);
}
displayPerson(person); // Name: John Doe Age: 30
