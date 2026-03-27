// ============================================================
// TOPIC 14 — LOOPS (Laço de Repetição)
// ============================================================

// ------------------------------------------------------------
// 1. FOR LOOP — when you know the count
// ------------------------------------------------------------
for (let i = 0; i < 5; i++) {
  console.log("Iteration:", i); // 0, 1, 2, 3, 4
}

// Countdown:
for (let i = 5; i > 0; i--) {
  console.log(i); // 5, 4, 3, 2, 1
}

// ------------------------------------------------------------
// 2. WHILE LOOP — repeat while condition is true
// ------------------------------------------------------------
let count = 0;
while (count < 3) {
  console.log("count:", count);
  count++; // always increment to avoid infinite loop!
}

// ------------------------------------------------------------
// 3. DO...WHILE — runs at least once
// ------------------------------------------------------------
let x = 10;
do {
  console.log("x:", x); // runs even though x > 5
  x++;
} while (x < 5);
// Logs once: "x: 10"

// ------------------------------------------------------------
// 4. FOR...OF — iterate array values
// ------------------------------------------------------------
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}

// With strings:
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}

// ------------------------------------------------------------
// 5. FOR...IN — iterate object keys
// ------------------------------------------------------------
const person = { name: "Ana", age: 25, city: "SP" };
for (const key in person) {
  console.log(key, ":", person[key]);
}

// ------------------------------------------------------------
// 6. BREAK & CONTINUE
// ------------------------------------------------------------
for (let i = 0; i < 10; i++) {
  if (i === 6) break;     // stop loop at 6
  if (i % 2 === 0) continue; // skip even numbers
  console.log(i); // prints 1, 3, 5
}

// ------------------------------------------------------------
// 7. NESTED LOOPS
// ------------------------------------------------------------
for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 3; col++) {
    console.log(`[${row},${col}]`);
  }
}
