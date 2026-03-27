// ============================================================
// TOPIC 06 — OPERATORS
// ============================================================

// ------------------------------------------------------------
// 1. ARITHMETIC OPERATORS
// ------------------------------------------------------------
console.log(10 + 3);  // 13 — addition
console.log(10 - 3);  // 7  — subtraction
console.log(10 * 3);  // 30 — multiplication
console.log(10 / 3);  // 3.333... — division
console.log(10 % 3);  // 1  — modulus (remainder)
console.log(10 ** 3); // 1000 — exponentiation
console.log(++x);     // increment
console.log(--x);     // decrement

// ------------------------------------------------------------
// 2. ASSIGNMENT OPERATORS
// ------------------------------------------------------------
let x = 10;
x += 5;  // x = x + 5  → 15
x -= 3;  // x = x - 3  → 12
x *= 2;  // x = x * 2  → 24
x /= 4;  // x = x / 4  → 6
x %= 4;  // x = x % 4  → 2
x **= 3; // x = x ** 3 → 8

// ------------------------------------------------------------
// 3. COMPARISON OPERATORS
// ------------------------------------------------------------
console.log(5 == "5");   // true  — loose equality (type coercion)
console.log(5 === "5");  // false — strict equality (no coercion) ✔ use this
console.log(5 != "5");   // false
console.log(5 !== "5");  // true  ✔
console.log(5 > 3);      // true
console.log(5 < 3);      // false
console.log(5 >= 5);     // true
console.log(5 <= 4);     // false

// ------------------------------------------------------------
// 4. LOGICAL OPERATORS
// ------------------------------------------------------------
console.log(true && true);   // true  — AND
console.log(true && false);  // false
console.log(false || true);  // true  — OR
console.log(!true);          // false — NOT

// Short-circuit evaluation:
const name = null;
const displayName = name || "Guest"; // "Guest"
const age = 25;
const isAdult = age >= 18 && "Can vote"; // "Can vote"

// Nullish coalescing — only falls back on null/undefined:
const val = null ?? "default"; // "default"
const val2 = 0 ?? "default";   // 0 (0 is not null/undefined)

// ------------------------------------------------------------
// 5. TERNARY OPERATOR
// ------------------------------------------------------------
const score = 75;
const grade = score >= 60 ? "Pass" : "Fail";
console.log(grade); // "Pass"

// Chained ternary (keep readable):
const letter = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "F";

// ------------------------------------------------------------
// 6. STRING OPERATOR
// ------------------------------------------------------------
const first = "Hello";
const second = "World";
console.log(first + " " + second); // "Hello World"
console.log(`${first} ${second}`); // same, with template literal

// ------------------------------------------------------------
// 7. TYPEOF OPERATOR
// ------------------------------------------------------------
console.log(typeof "hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof true);       // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object" (famous JS quirk!)
console.log(typeof {});         // "object"
console.log(typeof []);         // "object"
console.log(typeof function(){}); // "function"
