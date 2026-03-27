// ============================================================
// TOPIC 01 — INTERNAL & EXTERNAL JAVASCRIPT
// ============================================================
// JavaScript can be included in HTML in two main ways:
//   1. INTERNAL — written inside a <script> tag in the HTML
//   2. EXTERNAL — written in a separate .js file and linked
//
// This file is an example of EXTERNAL JavaScript.
// To use it, link it in your HTML like this:
//   <script src="01-internal-external-js.js"></script>
// ============================================================


// ------------------------------------------------------------
// INTERNAL JS — example (would be inside <script> in HTML)
// ------------------------------------------------------------

// <script>
//   alert("Hello from internal JS!");
//   console.log("This runs right inside the HTML file.");
// </script>


// ------------------------------------------------------------
// EXTERNAL JS — this is it! Code lives in its own .js file.
// ------------------------------------------------------------

console.log("Hello from external JS!");
console.log("This file is: 01-internal-external-js.js");


// ------------------------------------------------------------
// WHY USE EXTERNAL JS?
// ------------------------------------------------------------
// ✔ Keeps HTML clean and readable
// ✔ One file can be shared across multiple HTML pages
// ✔ Browser can cache the file (faster repeat loads)
// ✔ Easier to maintain and debug
// ✔ Enables team collaboration (designers vs developers)


// ------------------------------------------------------------
// SCRIPT TAG PLACEMENT
// ------------------------------------------------------------

// Option 1: Inside <head> — loads BEFORE page renders (⚠ avoid)
// <head>
//   <script src="app.js"></script>
// </head>

// Option 2: Before </body> — loads AFTER HTML (✔ safe)
// <body>
//   <!-- all HTML content -->
//   <script src="app.js"></script>
// </body>

// Option 3: Using defer — loads in parallel, runs after HTML (✔ modern best practice)
// <script src="app.js" defer></script>

// Option 4: Using async — loads and runs as soon as possible (use for independent scripts)
// <script src="app.js" async></script>


// ------------------------------------------------------------
// PRACTICAL EXAMPLE
// ------------------------------------------------------------

// This function could be called from a button in HTML:
// <button onclick="greetUser()">Click me</button>

function greetUser() {
  const name = prompt("What is your name?");
  if (name) {
    alert("Hello, " + name + "! Welcome to JavaScript.");
  }
}

// Or using DOM manipulation (preferred over onclick attribute):
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("greet-btn");
  if (btn) {
    btn.addEventListener("click", greetUser);
  }
});
