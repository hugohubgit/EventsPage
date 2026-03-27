// ============================================================
// TOPIC 02 — OUTPUT TYPES
// ============================================================
// JavaScript has multiple ways to output or display data.
// Each method has a specific use case.
// ============================================================


// ------------------------------------------------------------
// 1. console.log() — Debug output in the browser console
// ------------------------------------------------------------
// Most common. Use F12 to open DevTools and see the console.

console.log("Hello, World!");           // string
console.log(42);                         // number
console.log(true);                       // boolean
console.log([1, 2, 3]);                  // array
console.log({ name: "Ana", age: 25 });  // object

// Multiple values at once:
console.log("Name:", "Ana", "| Age:", 25);


// ------------------------------------------------------------
// 2. alert() — Popup dialog box
// ------------------------------------------------------------
// Blocks the page until the user clicks OK. Use sparingly.

// alert("This is an alert popup!");


// ------------------------------------------------------------
// 3. confirm() — Yes/No popup dialog
// ------------------------------------------------------------
// Returns true if OK is clicked, false if Cancel.

// const result = confirm("Are you sure?");
// console.log(result); // true or false


// ------------------------------------------------------------
// 4. prompt() — Input popup dialog
// ------------------------------------------------------------
// Returns the text the user typed, or null if cancelled.

// const name = prompt("What is your name?");
// console.log("User entered:", name);


// ------------------------------------------------------------
// 5. document.write() — Write to the HTML document
// ------------------------------------------------------------
// ⚠ Overwrites the entire page if called after load!
// Only safe during the initial page rendering.

// document.write("<h1>Hello from document.write!</h1>");


// ------------------------------------------------------------
// 6. innerHTML — Update a specific HTML element
// ------------------------------------------------------------
// The preferred way to display output in the page.

// const box = document.getElementById("output");
// box.innerHTML = "<strong>Updated!</strong>";

// textContent — same but ignores HTML tags (safer):
// box.textContent = "Plain text only";


// ------------------------------------------------------------
// CONSOLE VARIANTS
// ------------------------------------------------------------

console.log("Standard message");          // ℹ general info
console.warn("This is a warning");        // ⚠ yellow in console
console.error("This is an error");        // ✖ red in console
console.info("Informational message");    // same as log in most browsers

// console.table() — shows arrays/objects as a table
const users = [
  { name: "Ana", age: 25 },
  { name: "Bob", age: 30 },
];
console.table(users);

// console.group() — group related logs
console.group("User Details");
console.log("Name: Ana");
console.log("Age: 25");
console.groupEnd();

// console.time() — measure how long code takes
console.time("myTimer");
let sum = 0;
for (let i = 0; i < 1000000; i++) sum += i;
console.timeEnd("myTimer");

// console.clear() — clears the console
// console.clear();


// ------------------------------------------------------------
// QUICK COMPARISON
// ------------------------------------------------------------
// Method              | Use case
// --------------------|-----------------------------------
// console.log()       | Debugging during development
// alert()             | Simple user notification (rare)
// confirm()           | Ask user yes/no question
// prompt()            | Ask user for input
// document.write()    | Quick test only (avoid in production)
// innerHTML           | Update page content dynamically ✔
// textContent         | Update text safely (no HTML) ✔
