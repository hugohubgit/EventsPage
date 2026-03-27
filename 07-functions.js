// ============================================================
// TOPIC 07 — FUNCTIONS
// ============================================================

// ------------------------------------------------------------
// 1. FUNCTION DECLARATION
// ------------------------------------------------------------
// Hoisted — can be called before it's defined.
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Ana")); // "Hello, Ana!"

// ------------------------------------------------------------
// 2. FUNCTION EXPRESSION
// ------------------------------------------------------------
// Not hoisted. Stored in a variable.
const add = function(a, b) {
  return a + b;
};
console.log(add(3, 4)); // 7

// ------------------------------------------------------------
// 3. ARROW FUNCTION (ES6+)
// ------------------------------------------------------------
const multiply = (a, b) => a * b;          // implicit return
const square = n => n * n;                  // one param: no parens needed
const sayHi = () => "Hi!";                  // no params
const divide = (a, b) => {                  // block body: need return
  if (b === 0) return "Can't divide by 0";
  return a / b;
};
console.log(multiply(3, 4)); // 12
console.log(square(5));      // 25

// ------------------------------------------------------------
// 4. DEFAULT PARAMETERS
// ------------------------------------------------------------
function greetUser(name = "Guest", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}
console.log(greetUser());           // "Hello, Guest!"
console.log(greetUser("Ana"));      // "Hello, Ana!"
console.log(greetUser("Bob", "Hi")); // "Hi, Bob!"

// ------------------------------------------------------------
// 5. REST PARAMETERS
// ------------------------------------------------------------
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));       // 6
console.log(sum(1, 2, 3, 4, 5)); // 15

// ------------------------------------------------------------
// 6. CALLBACK FUNCTIONS
// ------------------------------------------------------------
function runLater(callback) {
  console.log("Before callback");
  callback();
  console.log("After callback");
}
runLater(() => console.log("I am the callback!"));

// ------------------------------------------------------------
// 7. IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)
// ------------------------------------------------------------
(function() {
  console.log("IIFE runs immediately!");
})();

// Arrow IIFE:
(() => console.log("Arrow IIFE!"))();

// ------------------------------------------------------------
// 8. PURE vs IMPURE FUNCTIONS
// ------------------------------------------------------------
// Pure: same input always gives same output, no side effects
const pureAdd = (a, b) => a + b; // ✔ pure

// Impure: depends on or modifies external state
let total = 0;
function impureAdd(n) { total += n; } // ✖ modifies external state
