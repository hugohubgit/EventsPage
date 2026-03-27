// ============================================================
// TOPIC 16 — CLASSES
// ============================================================

// ------------------------------------------------------------
// 1. BASIC CLASS
// ------------------------------------------------------------
class Animal {
  constructor(name, sound) {
    this.name = name;    // instance property
    this.sound = sound;
  }

  speak() {
    return `${this.name} says: ${this.sound}!`;
  }

  toString() {
    return `Animal(${this.name})`;
  }
}

const cat = new Animal("Cat", "Meow");
const dog = new Animal("Dog", "Woof");
console.log(cat.speak()); // "Cat says: Meow!"
console.log(dog.speak()); // "Dog says: Woof!"

// ------------------------------------------------------------
// 2. INHERITANCE — extends & super
// ------------------------------------------------------------
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Woof"); // call parent constructor
    this.breed = breed;
  }

  fetch(item) {
    return `${this.name} fetches the ${item}!`;
  }

  // Override parent method:
  speak() {
    return super.speak() + ` (${this.breed})`;
  }
}

const rex = new Dog("Rex", "Labrador");
console.log(rex.speak());        // "Rex says: Woof! (Labrador)"
console.log(rex.fetch("ball"));  // "Rex fetches the ball!"
console.log(rex instanceof Dog);    // true
console.log(rex instanceof Animal); // true

// ------------------------------------------------------------
// 3. STATIC METHODS & PROPERTIES
// ------------------------------------------------------------
class MathHelper {
  static PI = 3.14159;

  static circleArea(r) {
    return MathHelper.PI * r * r;
  }

  static add(a, b) { return a + b; }
}

console.log(MathHelper.PI);             // 3.14159
console.log(MathHelper.circleArea(5));  // 78.53...
console.log(MathHelper.add(3, 4));      // 7
// Static methods are called on the CLASS, not on instances.

// ------------------------------------------------------------
// 4. GETTERS & SETTERS
// ------------------------------------------------------------
class Temperature {
  constructor(celsius) {
    this._celsius = celsius;
  }

  get fahrenheit() {
    return this._celsius * 9/5 + 32;
  }

  set celsius(value) {
    if (value < -273.15) throw new Error("Below absolute zero!");
    this._celsius = value;
  }

  get celsius() { return this._celsius; }
}

const temp = new Temperature(100);
console.log(temp.fahrenheit); // 212
temp.celsius = 0;
console.log(temp.fahrenheit); // 32

// ------------------------------------------------------------
// 5. PRIVATE FIELDS (ES2022)
// ------------------------------------------------------------
class BankAccount {
  #balance = 0; // private field — can't be accessed outside

  deposit(amount) { this.#balance += amount; }
  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
  }
  get balance() { return this.#balance; }
}

const account = new BankAccount();
account.deposit(1000);
account.withdraw(250);
console.log(account.balance); // 750
// console.log(account.#balance); // ✖ SyntaxError
