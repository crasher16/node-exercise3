// ----------------------------------------------------
// Exercise 3 – Count zeros in an array
// Developer: עידן דרור
// Description:
// This program defines an array of integers and counts
// how many of its elements are equal to 0.
// The counting is done using a conditional (ternary) expression
// and without using 'if'.
// ----------------------------------------------------

// Define the array of integers (you can change these values to test)
const numbers = [0, 5, 3, 0, 12, 0, 9, 0, 0, 4, 7, 0];

// We'll keep a counter of how many zeros we found
let zeroCount = 0;

// ----------------------------------------------------
// Loop through each number in the array
// For each element:
//   - if the number is 0  → add 1
//   - otherwise           → add 0
// We do this using the ternary operator (condition ? valueIfTrue : valueIfFalse)
// ----------------------------------------------------
for (let i = 0; i < numbers.length; i++) {
  zeroCount += numbers[i] === 0 ? 1 : 0;
}

// Print the result
console.log("Total zeros in array:", zeroCount);
