// ============================================================
// TOPIC 12 — IF / ELSE
// ============================================================

// ------------------------------------------------------------
// 1. BASIC IF / ELSE IF / ELSE
// ------------------------------------------------------------
const score = 78;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 75) {
  console.log("Grade: B");
} else if (score >= 60) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}

// ------------------------------------------------------------
// 2. TRUTHY & FALSY VALUES
// ------------------------------------------------------------
// FALSY values (treated as false in conditions):
// false, 0, "", null, undefined, NaN

if (0) console.log("won't run");           // 0 is falsy
if ("") console.log("won't run");          // empty string is falsy
if (null) console.log("won't run");        // null is falsy
if ("hello") console.log("will run!");     // non-empty string is truthy
if (1) console.log("will run!");           // non-zero number is truthy

// ------------------------------------------------------------
// 3. LOGICAL OPERATORS IN CONDITIONS
// ------------------------------------------------------------
const age = 20;
const hasID = true;

if (age >= 18 && hasID) {
  console.log("Entry allowed");
}

const isWeekend = false;
const isHoliday = true;
if (isWeekend || isHoliday) {
  console.log("Day off!");
}

// ------------------------------------------------------------
// 4. NESTED IF
// ------------------------------------------------------------
const username = "admin";
const password = "1234";

if (username === "admin") {
  if (password === "1234") {
    console.log("Welcome, admin!");
  } else {
    console.log("Wrong password");
  }
} else {
  console.log("Unknown user");
}

// ------------------------------------------------------------
// 5. SHORT FORMS
// ------------------------------------------------------------
// Single line (only when simple):
if (age >= 18) console.log("Adult");

// Ternary (for expressions):
const status = age >= 18 ? "Adult" : "Minor";

// Logical AND short-circuit:
const isLoggedIn = true;
isLoggedIn && console.log("User is logged in");

// Optional chaining:
const user = { profile: { name: "Ana" } };
console.log(user?.profile?.name);    // "Ana"
console.log(user?.address?.city);    // undefined (no error)
