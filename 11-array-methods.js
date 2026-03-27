// ============================================================
// TOPIC 11 — ARRAY METHODS
// ============================================================

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const users = [
  { name: "Ana", age: 25, active: true },
  { name: "Bob", age: 17, active: false },
  { name: "Carla", age: 32, active: true },
];

// ------------------------------------------------------------
// TRANSFORMATION
// ------------------------------------------------------------

// .map() — transforms every element, returns new array
const doubled = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

const names = users.map(u => u.name);
// ["Ana", "Bob", "Carla"]

// .filter() — keeps elements that pass a test
const evens = numbers.filter(n => n % 2 === 0);
// [2, 4, 6, 8, 10]

const adults = users.filter(u => u.age >= 18);
// [Ana, Carla]

// .reduce() — reduces array to a single value
const sum = numbers.reduce((acc, n) => acc + n, 0);
// 55

const totalAge = users.reduce((acc, u) => acc + u.age, 0);
// 74

// ------------------------------------------------------------
// SEARCHING
// ------------------------------------------------------------

// .find() — returns first element that matches
const firstAdult = users.find(u => u.age >= 18); // { name: "Ana", ... }

// .findIndex() — returns index of first match
const idx = users.findIndex(u => u.name === "Bob"); // 1

// .some() — true if at least one passes
const hasMinor = users.some(u => u.age < 18); // true

// .every() — true if all pass
const allActive = users.every(u => u.active); // false

// ------------------------------------------------------------
// SORTING
// ------------------------------------------------------------
const unsorted = [3, 1, 4, 1, 5, 9, 2, 6];
const sorted = [...unsorted].sort((a, b) => a - b); // ascending
const desc = [...unsorted].sort((a, b) => b - a);   // descending

const sortedUsers = [...users].sort((a, b) => a.name.localeCompare(b.name));

// ------------------------------------------------------------
// OTHER USEFUL METHODS
// ------------------------------------------------------------
const flat = [[1, 2], [3, 4], [5]].flat();      // [1,2,3,4,5]
const flatMapped = numbers.flatMap(n => [n, n*2]); // [1,2,2,4,3,6...]

const joined = ["a", "b", "c"].join(" - ");   // "a - b - c"
const sliced = numbers.slice(2, 5);            // [3, 4, 5]
const reversed = [...numbers].reverse();        // [10,9,8,7,6,5,4,3,2,1]

// forEach — runs function for each element, returns nothing
numbers.forEach((n, index) => {
  // console.log(index, n);
});

// Array.from — create array from iterable
const letters = Array.from("hello"); // ["h","e","l","l","o"]
const range = Array.from({ length: 5 }, (_, i) => i + 1); // [1,2,3,4,5]
