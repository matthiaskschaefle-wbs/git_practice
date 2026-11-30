var fruit = "banana"; // global

if (true) {
    let snack = "banana";
    // let snack = "apple"; // SyntaxError: already declared
    const drink = "juice";
    var fruit = "mango"; // overwrites the global fruit
    console.log("Inside block:", snack, drink, fruit);
}

// console.log("Outside block:", snack); // ReferenceError: snack is not defined
console.log("Outside block:", fruit); // mango
