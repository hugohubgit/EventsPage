// ============================================================
// TOPIC 04 — SYNTAX
// ============================================================
// Syntax is the set of rules that define how JavaScript is written.
// Break these rules → SyntaxError.
// ============================================================


// ------------------------------------------------------------
// 1. CASE SENSITIVITY
// ------------------------------------------------------------
// JavaScript is case-sensitive. These are 3 different things:

let myvar = "lowercase";
let myVar = "camelCase";
let MyVar = "PascalCase";

console.log(myvar, myVar, MyVar);

// Built-in keywords are always lowercase:
// let, const, var, if, else, for, while, function, return, etc.


// ------------------------------------------------------------
// 2. NAMING RULES
// ------------------------------------------------------------

// ✔ Valid names:
let firstName = "Ana";      // camelCase (recommended for variables)
let _private = 42;           // underscore prefix (common for "private")
let $element = "div";        // dollar sign (used by jQuery)
let name1 = "Bob";           // number allowed (not at start)

// ✖ Invalid names (these would throw SyntaxError):
// let 1name = "bad";         starts with number
// let my-var = "bad";        hyphens not allowed
// let my var = "bad";        spaces not allowed
// let let = "bad";           reserved keyword
// let class = "bad";         reserved keyword


// ------------------------------------------------------------
// 3. NAMING CONVENTIONS (style, not rules)
// ------------------------------------------------------------

let userName = "Ana";                // camelCase → variables & functions
const MAX_CONNECTIONS = 100;         // UPPER_SNAKE_CASE → constants
class UserAccount {}                 // PascalCase → classes
function calculateTotal() {}         // camelCase → functions
const isLoggedIn = true;             // boolean: prefix with is/has/can


// ------------------------------------------------------------
// 4. WHITESPACE
// ------------------------------------------------------------
// JS ignores extra spaces — these are all identical:

let a=1+2;
let b = 1 + 2;
let c  =  1  +  2;

console.log(a, b, c); // 3 3 3

// Use consistent indentation: 2 spaces (or 4) is standard.


// ------------------------------------------------------------
// 5. SEMICOLONS
// ------------------------------------------------------------
// JS uses Automatic Semicolon Insertion (ASI), but be explicit.

let x = 5;    // with semicolon ✔ recommended
let y = 10    // without — usually works due to ASI
// ⚠ ASI can cause unexpected bugs in edge cases


// ------------------------------------------------------------
// 6. STRINGS — QUOTE STYLES
// ------------------------------------------------------------

const s1 = "Double quotes";
const s2 = 'Single quotes';
const s3 = `Template literal — supports ${x + y} expressions`;  // backticks

// Escaping quotes inside strings:
const s4 = "She said \"hello\"";
const s5 = 'It\'s a beautiful day';
const s6 = `No escaping needed for "quotes" or 'apostrophes'`;

console.log(s3); // Template literal — supports 15 expressions
console.log(s4, s5, s6);

// Multiline strings (only possible with backticks natively):
const multiline = `
  Line 1
  Line 2
  Line 3
`;
console.log(multiline);


// ------------------------------------------------------------
// 7. COMMENTS
// ------------------------------------------------------------

// Single-line comment

/*
  Multi-line comment block.
  Use for longer explanations or temporarily disabling code.
*/

/**
 * JSDoc style — used by IDEs to generate documentation
 * @param {string} name - The user's name
 * @returns {string} A greeting string
 */
function greet(name) {
  return `Hello, ${name}!`;
}


// ------------------------------------------------------------
// 8. RESERVED WORDS (cannot be used as variable names)
// ------------------------------------------------------------
// break, case, catch, class, const, continue, debugger,
// default, delete, do, else, export, extends, false, finally,
// for, function, if, import, in, instanceof, let, new, null,
// return, static, super, switch, this, throw, true, try,
// typeof, var, void, while, with, yield


// ------------------------------------------------------------
// 9. STRICT MODE
// ------------------------------------------------------------
// Opt in to stricter JS rules — catches silent errors.
// Add at top of file or function.

"use strict";

// In strict mode:
// - Using undeclared variables throws ReferenceError
// - Deleting variables is not allowed
// - Duplicate parameter names are not allowed
