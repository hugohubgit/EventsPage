// ============================================================
// TOPIC 03 — STATEMENTS
// ============================================================
// A JavaScript program is a list of statements.
// A statement is an instruction that JS executes, line by line.
// Most statements end with a semicolon (;).
// ============================================================


// ------------------------------------------------------------
// 1. DECLARATION STATEMENTS
// ------------------------------------------------------------
// Creates variables, constants, or functions.

let name = "Ana";
const PI = 3.14159;
var oldStyle = "avoid var";

function sayHello(person) {
  return "Hello, " + person + "!";
}

console.log(sayHello(name)); // "Hello, Ana!"


// ------------------------------------------------------------
// 2. EXPRESSION STATEMENTS
// ------------------------------------------------------------
// Evaluates an expression. Often has a side effect.

let x = 5;        // assignment
x = x + 1;        // re-assignment
x++;               // increment
console.log(x);   // function call


// ------------------------------------------------------------
// 3. BLOCK STATEMENTS
// ------------------------------------------------------------
// Groups multiple statements with { }

{
  let blockVar = 100;
  let blockVar2 = 200;
  console.log("Block sum:", blockVar + blockVar2); // 300
}
// blockVar is not accessible here (block scope)


// ------------------------------------------------------------
// 4. CONTROL FLOW STATEMENTS
// ------------------------------------------------------------

// if / else
const age = 20;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

// switch
const day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the week");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  default:
    console.log("Some other day");
}

// for loop
for (let i = 0; i < 3; i++) {
  console.log("Loop iteration:", i);
}

// while loop
let count = 0;
while (count < 3) {
  console.log("Count:", count);
  count++;
}


// ------------------------------------------------------------
// 5. RETURN STATEMENT
// ------------------------------------------------------------
// Exits a function and optionally returns a value.

function add(a, b) {
  return a + b; // exits here, returns the sum
  console.log("This line never runs"); // unreachable code
}
console.log(add(3, 4)); // 7


// ------------------------------------------------------------
// 6. BREAK & CONTINUE STATEMENTS
// ------------------------------------------------------------

for (let i = 0; i < 5; i++) {
  if (i === 3) break;       // stop the loop at 3
  console.log("i =", i);    // prints 0, 1, 2
}

for (let i = 0; i < 5; i++) {
  if (i === 2) continue;    // skip 2
  console.log("j =", i);   // prints 0, 1, 3, 4
}


// ------------------------------------------------------------
// 7. SEMICOLONS
// ------------------------------------------------------------
// JavaScript uses ASI (Automatic Semicolon Insertion)
// but it's best practice to always add them manually.

let a = 1;   // with semicolon ✔
let b = 2    // without — JS adds it automatically
console.log(a + b); // 3


// ------------------------------------------------------------
// 8. COMMENTS (these are also part of syntax!)
// ------------------------------------------------------------

// Single-line comment — ignored by JS engine

/*
  Multi-line comment
  Great for longer explanations
*/

/**
 * JSDoc comment — used to document functions
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum
 */
function sum(a, b) {
  return a + b;
}
