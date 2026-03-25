// Basic JavaScript Console Challenge

console.log("Welcome to the JS Console Challenge!");

// 1. Addition
function addNumbers(a, b) {
    return a + b;
}

// 2. Subtraction
function subtractNumbers(a, b) {
    return a - b;
}

// 3. Multiplication
function multiplyNumbers(a, b) {
    return a * b;
}

// 4. Division
function divideNumbers(a, b) {
    if (b === 0) {
        return "Cannot divide by zero!";
    }
    return a / b;
}

// --- Testing the functions with sample values ---

console.log("Addition (10 + 5) =", addNumbers(10, 5));
console.log("Subtraction (20 - 7) =", subtractNumbers(20, 7));
console.log("Multiplication (8 * 4) =", multiplyNumbers(8, 4));
console.log("Division (15 / 3) =", divideNumbers(15, 3));
console.log("Division (10 / 0) =", divideNumbers(10, 0)); // Test divide by zero

console.log("Challenge Completed!");
