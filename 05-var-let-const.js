// ============================================================
// TOPIC 05 — VAR, LET & CONST
// ============================================================
// Three ways to declare variables in JavaScript.
// Rule of thumb: use const by default, let when needed, never var.
// ============================================================


// ------------------------------------------------------------
// 1. VAR — The old way (avoid in modern code)
// ------------------------------------------------------------
// - Function-scoped (not block-scoped)
// - Hoisted to top of its scope (initialized as undefined)
// - Can be re-declared in the same scope
// - Can be reassigned

var name = "Ana";
var name = "Bob"; // re-declaration: allowed with var (bad practice!)
name = "Carlos";  // reassignment: allowed
console.log(name); // "Carlos"

// Hoisting with var:
console.log(hoisted); // undefined (not an error!)
var hoisted = "I was hoisted";
console.log(hoisted); // "I was hoisted"


// ------------------------------------------------------------
// 2. LET — The modern reassignable variable
// ------------------------------------------------------------
// - Block-scoped { }
// - NOT hoisted (Temporal Dead Zone — accessing before declaration = ReferenceError)
// - Cannot be re-declared in the same scope
// - Can be reassigned

let score = 0;
score = 10;      // reassignment: OK ✔
score += 5;      // score = 15
console.log(score); // 15

// let score = 99; // ✖ SyntaxError: Identifier 'score' already declared


// ------------------------------------------------------------
// 3. CONST — The modern constant
// ------------------------------------------------------------
// - Block-scoped { }
// - NOT hoisted
// - Cannot be re-declared
// - Cannot be reassigned (the binding is constant)
// - MUST be initialized on declaration

const PI = 3.14159;
console.log(PI); // 3.14159
// PI = 3;       // ✖ TypeError: Assignment to constant variable

// const x;      // ✖ SyntaxError: Missing initializer


// ------------------------------------------------------------
// SCOPE COMPARISON
// ------------------------------------------------------------

// var — function-scoped, leaks out of blocks:
function demoVar() {
  if (true) {
    var leaked = "I escaped the block!";
  }
  console.log(leaked); // ✔ "I escaped the block!" — bad!
}
demoVar();

// let/const — block-scoped, stays inside {}:
function demoLetConst() {
  if (true) {
    let blockLet = "I stay inside";
    const blockConst = "Me too";
    console.log(blockLet, blockConst); // works here
  }
  // console.log(blockLet); // ✖ ReferenceError
}
demoLetConst();


// ------------------------------------------------------------
// CONST WITH OBJECTS & ARRAYS
// ------------------------------------------------------------
// const prevents REASSIGNMENT but not MUTATION

const user = { name: "Ana", age: 25 };
user.age = 26;         // ✔ mutation OK
user.city = "SP";      // ✔ adding property OK
// user = {};          // ✖ TypeError — can't reassign the binding

const colors = ["red", "green"];
colors.push("blue");   // ✔ mutation OK
// colors = [];        // ✖ TypeError

console.log(user);   // { name: 'Ana', age: 26, city: 'SP' }
console.log(colors); // ['red', 'green', 'blue']


// ------------------------------------------------------------
// HOISTING SUMMARY
// ------------------------------------------------------------
// var   → hoisted, initialized as undefined
// let   → hoisted, NOT initialized (Temporal Dead Zone)
// const → hoisted, NOT initialized (Temporal Dead Zone)

// console.log(a); // undefined (var hoisted)
var a = 1;

// console.log(b); // ✖ ReferenceError (TDZ)
let b = 2;


// ------------------------------------------------------------
// QUICK REFERENCE TABLE
// ------------------------------------------------------------
// Feature          | var       | let       | const
// -----------------|-----------|-----------|----------
// Scope            | function  | block     | block
// Hoisted          | yes (undef)| TDZ      | TDZ
// Re-declare       | yes       | no        | no
// Reassign         | yes       | yes       | no
// Must initialize  | no        | no        | YES
// Use today?       | avoid     | when needed| default ✔
