// ============================================================
// TOPIC 08 — OBJECTS
// ============================================================

// ------------------------------------------------------------
// 1. OBJECT LITERAL
// ------------------------------------------------------------
const person = {
  name: "Ana",
  age: 25,
  city: "São Paulo",
  isStudent: true,
};
console.log(person.name);      // dot notation
console.log(person["age"]);    // bracket notation

// ------------------------------------------------------------
// 2. METHODS (functions inside objects)
// ------------------------------------------------------------
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
  describe() {
    return `${this.year} ${this.brand} ${this.model}`;
  },
};
console.log(car.describe()); // "2022 Toyota Corolla"

// ------------------------------------------------------------
// 3. ADDING, UPDATING, DELETING PROPERTIES
// ------------------------------------------------------------
const dog = { name: "Rex" };
dog.breed = "Labrador";   // add
dog.name = "Max";         // update
delete dog.breed;          // delete
console.log(dog);          // { name: "Max" }

// ------------------------------------------------------------
// 4. OBJECT DESTRUCTURING
// ------------------------------------------------------------
const { name, age, city = "Unknown" } = person;
console.log(name, age, city); // "Ana" 25 "São Paulo"

// Rename while destructuring:
const { name: fullName } = person;
console.log(fullName); // "Ana"

// ------------------------------------------------------------
// 5. SPREAD OPERATOR WITH OBJECTS
// ------------------------------------------------------------
const base = { color: "red", size: "M" };
const updated = { ...base, size: "L", stock: 10 };
console.log(updated); // { color: "red", size: "L", stock: 10 }

// ------------------------------------------------------------
// 6. OBJECT METHODS
// ------------------------------------------------------------
const obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj));    // ["a", "b", "c"]
console.log(Object.values(obj));  // [1, 2, 3]
console.log(Object.entries(obj)); // [["a",1], ["b",2], ["c",3]]

// Object.assign — shallow merge:
const merged = Object.assign({}, base, { extra: true });

// ------------------------------------------------------------
// 7. CHECKING PROPERTIES
// ------------------------------------------------------------
console.log("name" in person);          // true
console.log(person.hasOwnProperty("age")); // true
