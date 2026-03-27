// ============================================================
// TOPIC 18 — JSON (JavaScript Object Notation)
// ============================================================

// ------------------------------------------------------------
// 1. WHAT IS JSON?
// ------------------------------------------------------------
// JSON is a text format for storing and transporting data.
// It looks like a JS object but has stricter rules:
// - Keys MUST be in double quotes
// - Values can be: string, number, boolean, null, array, object
// - No functions, no undefined, no comments

// ------------------------------------------------------------
// 2. JSON.stringify() — JS object → JSON string
// ------------------------------------------------------------
const user = {
  name: "Ana",
  age: 25,
  active: true,
  hobbies: ["reading", "coding"],
  address: { city: "São Paulo", country: "Brazil" },
};

const jsonString = JSON.stringify(user);
console.log(jsonString);
// '{"name":"Ana","age":25,"active":true,...}'

// With formatting (pretty print):
const pretty = JSON.stringify(user, null, 2);
console.log(pretty);
/*
{
  "name": "Ana",
  "age": 25,
  ...
}
*/

// ------------------------------------------------------------
// 3. JSON.parse() — JSON string → JS object
// ------------------------------------------------------------
const jsonData = '{"name":"Bob","age":30,"active":false}';
const parsed = JSON.parse(jsonData);

console.log(parsed.name);  // "Bob"
console.log(parsed.age);   // 30
console.log(typeof parsed); // "object"

// ------------------------------------------------------------
// 4. COMMON USE CASE — fetch API response
// ------------------------------------------------------------
// (Requires a real server — this is the typical pattern)
/*
fetch("https://api.example.com/users")
  .then(response => response.json())  // parses JSON automatically
  .then(data => {
    console.log(data); // JS object ready to use
  });
*/

// ------------------------------------------------------------
// 5. ERROR HANDLING
// ------------------------------------------------------------
const invalid = "{ name: Ana }"; // invalid JSON (key not quoted)
try {
  const result = JSON.parse(invalid);
} catch (error) {
  console.error("JSON parse failed:", error.message);
}

// ------------------------------------------------------------
// 6. DEEP CLONE with JSON (quick trick)
// ------------------------------------------------------------
const original = { a: 1, b: { c: 2 } };
const deepCopy = JSON.parse(JSON.stringify(original));

deepCopy.b.c = 99;
console.log(original.b.c); // 2 — original unchanged!
// ⚠ Limitation: loses functions, undefined, Date objects

// ------------------------------------------------------------
// 7. STORING IN LOCALSTORAGE
// ------------------------------------------------------------
const settings = { theme: "dark", fontSize: 16 };

// Save:
localStorage.setItem("settings", JSON.stringify(settings));

// Load:
const saved = localStorage.getItem("settings");
const loadedSettings = saved ? JSON.parse(saved) : {};
console.log(loadedSettings.theme); // "dark"
