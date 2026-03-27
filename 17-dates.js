// ============================================================
// TOPIC 17 — DATE MANIPULATION
// ============================================================

// ------------------------------------------------------------
// 1. CREATING DATES
// ------------------------------------------------------------
const now = new Date();                      // current date & time
const specific = new Date("2024-06-15");     // from string
const byParts = new Date(2024, 5, 15, 10, 30); // year, month(0-indexed!), day, h, m
const fromMs = new Date(0);                  // Jan 1, 1970 (Unix epoch)

console.log(now);
console.log(specific);
// ⚠ Month is 0-indexed: 0=Jan, 1=Feb, ..., 11=Dec

// ------------------------------------------------------------
// 2. GETTING DATE PARTS
// ------------------------------------------------------------
const d = new Date();
console.log(d.getFullYear());    // 2024
console.log(d.getMonth());       // 0-11 (add 1 for human-readable)
console.log(d.getDate());        // 1-31 (day of month)
console.log(d.getDay());         // 0-6 (0=Sunday, 6=Saturday)
console.log(d.getHours());       // 0-23
console.log(d.getMinutes());     // 0-59
console.log(d.getSeconds());     // 0-59
console.log(d.getMilliseconds()); // 0-999
console.log(d.getTime());        // ms since Unix epoch

// ------------------------------------------------------------
// 3. SETTING DATE PARTS
// ------------------------------------------------------------
const myDate = new Date();
myDate.setFullYear(2025);
myDate.setMonth(11);   // December
myDate.setDate(25);    // 25th
console.log(myDate);   // Christmas 2025

// ------------------------------------------------------------
// 4. FORMATTING DATES
// ------------------------------------------------------------
const today = new Date();
console.log(today.toLocaleDateString());   // "6/15/2024" (locale-specific)
console.log(today.toLocaleTimeString());   // "10:30:00 AM"
console.log(today.toLocaleString());       // date + time
console.log(today.toISOString());          // "2024-06-15T13:30:00.000Z"
console.log(today.toDateString());         // "Sat Jun 15 2024"

// Custom locale format:
console.log(today.toLocaleDateString("pt-BR")); // "15/06/2024"
console.log(today.toLocaleDateString("en-US", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
})); // "Saturday, June 15, 2024"

// ------------------------------------------------------------
// 5. DATE ARITHMETIC
// ------------------------------------------------------------
const start = new Date("2024-01-01");
const end = new Date("2024-12-31");

const diffMs = end - start;             // difference in ms
const diffDays = diffMs / (1000 * 60 * 60 * 24); // convert to days
console.log(`Days in 2024: ${diffDays}`); // 365

// Add 30 days to today:
const future = new Date();
future.setDate(future.getDate() + 30);
console.log("30 days from now:", future.toLocaleDateString());

// ------------------------------------------------------------
// 6. COMPARING DATES
// ------------------------------------------------------------
const date1 = new Date("2024-01-01");
const date2 = new Date("2024-06-15");

console.log(date1 < date2);   // true
console.log(date1 > date2);   // false
console.log(date1.getTime() === date2.getTime()); // false

// ------------------------------------------------------------
// 7. DATE.NOW()
// ------------------------------------------------------------
const startTime = Date.now(); // ms since epoch — for performance timing
// ...some code...
const elapsed = Date.now() - startTime;
console.log(`Elapsed: ${elapsed}ms`);
