//Part 1
function greet (name) {
    return "Hello, " + name;
}
//Step 2
console.log(greet("Pear"));

//Part 2
function addNumbers (num1, num2) {
    return num1 + num2;
}

console.log(addNumbers(5, 10));

//Part 3
let x = 10;
console.log(x);

function changeValue() {
    x = 20;
    console.log("x inside function:", x);
}

console.log("x before function call:", x);
changeValue();
console.log("x after function call:", x);

//Part 4
function outerFunction() {
    let count = 0;
    return function() {
        count++;
        return count;
    }
}

const counter = outerFunction();
//first call
console.log(counter());
//second call
console.log(counter());
//third call
console.log(counter());
