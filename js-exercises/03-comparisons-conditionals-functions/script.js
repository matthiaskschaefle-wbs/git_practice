greet();           // works
// greetExpression(); // error

console.log("5 == '5':", 5 == "5");
console.log("5 === '5':", 5 === "5");

console.log("10 != '10':", 10 != "10");
console.log("10 !== '10':", 10 !== "10");

console.log("5 > 3:", 5 > 3);
console.log("'5' > '3':", "5" > "3");
console.log("10 < 20:", 10 < 20);
console.log("'10' < '20':", "10" < "20");

let temperatureOutside = 20;

if (temperatureOutside < 15) {
    console.log("Wear a coat");
} else if (temperatureOutside <= 25) {
    console.log("No coat needed");
} else {
    console.log("Wear a t-shirt");
}

let temperature = 15;

switch (temperature) {
    case 10:
        console.log("10 degrees: wear a coat");
        break;
    case 20:
        console.log("20 degrees: wear a sweater");
        break;
    case 30:
        console.log("30 degrees: wear a t-shirt");
        break;
    default:
        console.log("No specific advice");
}

function greet() {
    console.log("Hello, World!");
}
greet();

function square(number) {
    return number * number;
}

let result = square(5);
console.log(result);

function getDayName(day) {
    switch (day) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Sturday";
    }
}

console.log(getDayName(0));

const squareExpression = function (number) {
    return number * number;
};

console.log(squareExpression(3));

const getDayNameExpression = function (day) {
    switch (day) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "Invalid day";
    }
};

console.log(getDayNameExpression(3));

// Declarations are hoisted: they can be called before they are defined.
// Expressions are not: they only exist after the variable line runs.