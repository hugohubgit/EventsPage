// ============================================================
// TOPIC 09 — EVENTS
// ============================================================

// ------------------------------------------------------------
// 1. ADDEVENTLISTENER (preferred method)
// ------------------------------------------------------------
// element.addEventListener("eventType", handlerFunction);

const btn = document.getElementById("myBtn");
btn.addEventListener("click", function(event) {
  console.log("Button clicked!", event);
});

// Arrow function version:
btn.addEventListener("click", (e) => {
  console.log("Target:", e.target);
  console.log("Type:", e.type);
});

// ------------------------------------------------------------
// 2. COMMON EVENT TYPES
// ------------------------------------------------------------
// MOUSE:
// click         — single click
// dblclick      — double click
// mousedown     — mouse button pressed
// mouseup       — mouse button released
// mouseover     — cursor enters element
// mouseout      — cursor leaves element
// mousemove     — cursor moves over element

// KEYBOARD:
// keydown       — key pressed
// keyup         — key released
// keypress      — key pressed (deprecated, use keydown)

// FORM:
// submit        — form submitted
// change        — input value changed
// input         — input value changing (real-time)
// focus         — element gains focus
// blur          — element loses focus

// WINDOW/DOCUMENT:
// load          — page fully loaded
// DOMContentLoaded — HTML parsed (before images)
// resize        — window resized
// scroll        — page scrolled

// ------------------------------------------------------------
// 3. THE EVENT OBJECT
// ------------------------------------------------------------
document.addEventListener("keydown", function(e) {
  console.log("Key pressed:", e.key);       // "Enter", "a", etc.
  console.log("Key code:", e.code);          // "Enter", "KeyA"
  console.log("Ctrl held?", e.ctrlKey);      // true/false
  console.log("Target element:", e.target);  // the element
});

// ------------------------------------------------------------
// 4. EVENT PROPAGATION
// ------------------------------------------------------------
// Events bubble UP the DOM by default.
// parent.addEventListener("click", handler, false); // bubbling (default)
// parent.addEventListener("click", handler, true);  // capturing

// Stop propagation:
btn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevents bubbling to parent
});

// Prevent default behavior:
const link = document.querySelector("a");
link?.addEventListener("click", (e) => {
  e.preventDefault(); // stops navigation
  console.log("Link click intercepted!");
});

// ------------------------------------------------------------
// 5. REMOVE EVENT LISTENER
// ------------------------------------------------------------
function handler() { console.log("clicked"); }
btn.addEventListener("click", handler);
btn.removeEventListener("click", handler); // must pass same function reference

// ------------------------------------------------------------
// 6. EVENT DELEGATION
// ------------------------------------------------------------
// Instead of adding listeners to each child, listen on the parent.
const list = document.getElementById("myList");
list?.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    console.log("Clicked item:", e.target.textContent);
  }
});
