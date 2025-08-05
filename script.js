/*
======================================
   STRING MANIPULATION FUNCTIONS
======================================
*/

// Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Count Characters in a String
function countCharacters(str) {
  return str.length;
}

// Capitalize the first letter of each word
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/* ----- Example Usage ----- */
console.log("=== STRING FUNCTIONS ===");
console.log("Reverse 'hello':", reverseString("hello")); 
console.log("Count 'hello':", countCharacters("hello")); 
console.log("Capitalize words:", capitalizeWords("hello world from js")); 
console.log("\n");


/*
======================================
          ARRAY FUNCTIONS
======================================
*/

// Find Maximum in an Array
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum in an Array
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array Elements
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter Array based on a condition function
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

/* ----- Example Usage ----- */
console.log("=== ARRAY FUNCTIONS ===");
const numbers = [3, 7, 2, 9, 5];
console.log("Array:", numbers);
console.log("Max:", findMax(numbers));    
console.log("Min:", findMin(numbers));    
console.log("Sum:", sumArray(numbers));   
console.log("Even numbers:", filterArray(numbers, n => n % 2 === 0)); 
console.log("\n");


/*
======================================
       MATHEMATICAL FUNCTIONS
======================================
*/

// Factorial of a number
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence up to n terms
function fibonacci(n) {
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}

/* ----- Example Usage ----- */
console.log("=== MATH FUNCTIONS ===");
console.log("Factorial of 9:", factorial(9));         
console.log("Is 7 prime?:", isPrime(7));           
console.log("First 7 Fibonacci numbers:", fibonacci(7)); 
