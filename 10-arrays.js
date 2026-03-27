// ============================================================
// TOPIC 10 — ARRAYS
// ============================================================

// ------------------------------------------------------------
// 1. CREATING ARRAYS
// ------------------------------------------------------------
const fruits = ["apple", "banana", "cherry"];
const mixed = [1, "two", true, null, { key: "val" }];
const empty = [];
const fromNew = new Array(3); // [empty x3] — avoid

// ------------------------------------------------------------
// 2. ACCESSING ELEMENTS
// ------------------------------------------------------------
console.log(fruits[0]);   // "apple"   (first)
console.log(fruits[2]);   // "cherry"  (last by index)
console.log(fruits.at(-1)); // "cherry" (last — modern way)
console.log(fruits.length); // 3

// ------------------------------------------------------------
// 3. MODIFYING ARRAYS
// ------------------------------------------------------------
fruits.push("date");         // add to end   → ["apple","banana","cherry","date"]
fruits.pop();                // remove end   → ["apple","banana","cherry"]
fruits.unshift("avocado");   // add to start → ["avocado","apple","banana","cherry"]
fruits.shift();              // remove start → ["apple","banana","cherry"]
fruits.splice(1, 1, "blueberry"); // at index 1, remove 1, insert "blueberry"
console.log(fruits); // ["apple", "blueberry", "cherry"]

// ------------------------------------------------------------
// 4. DESTRUCTURING
// ------------------------------------------------------------
const [first, second, ...rest] = ["a", "b", "c", "d"];
console.log(first, second, rest); // "a" "b" ["c","d"]

// ------------------------------------------------------------
// 5. SPREAD OPERATOR
// ------------------------------------------------------------
const a = [1, 2, 3];
const b = [4, 5, 6];
const combined = [...a, ...b]; // [1,2,3,4,5,6]
const copy = [...a]; // shallow copy

// ------------------------------------------------------------
// 6. CHECKING
// ------------------------------------------------------------
console.log(Array.isArray(fruits)); // true
console.log(fruits.includes("apple")); // true
console.log(fruits.indexOf("cherry")); // 2
