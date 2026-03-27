// ============================================================
// TOPIC 15 — SETTIMEOUT & SETINTERVAL
// ============================================================

// ------------------------------------------------------------
// 1. setTimeout — run once after a delay
// ------------------------------------------------------------
// setTimeout(callback, delayInMs)

setTimeout(function() {
  console.log("Runs after 2 seconds");
}, 2000);

// Arrow function version:
setTimeout(() => {
  console.log("Arrow version after 1 second");
}, 1000);

// With extra arguments:
function greet(name, greeting) {
  console.log(`${greeting}, ${name}!`);
}
setTimeout(greet, 3000, "Ana", "Hello"); // extra args passed to greet

// ------------------------------------------------------------
// 2. clearTimeout — cancel a pending timeout
// ------------------------------------------------------------
const timeoutId = setTimeout(() => {
  console.log("This will be cancelled!");
}, 5000);

clearTimeout(timeoutId); // cancels it before it runs

// ------------------------------------------------------------
// 3. setInterval — repeat on a schedule
// ------------------------------------------------------------
// setInterval(callback, intervalInMs)

let counter = 0;
const intervalId = setInterval(() => {
  counter++;
  console.log("Tick:", counter);
  if (counter >= 5) {
    clearInterval(intervalId); // stop after 5 ticks
    console.log("Interval stopped.");
  }
}, 1000);

// ------------------------------------------------------------
// 4. clearInterval — stop an interval
// ------------------------------------------------------------
const id = setInterval(() => console.log("tick"), 500);
// Later:
clearInterval(id);

// ------------------------------------------------------------
// 5. setTimeout with 0ms — "next tick"
// ------------------------------------------------------------
// Even with 0ms, callback runs AFTER synchronous code finishes.
console.log("1 - synchronous");
setTimeout(() => console.log("3 - async (0ms delay)"), 0);
console.log("2 - synchronous");
// Output: 1 → 2 → 3

// ------------------------------------------------------------
// 6. PRACTICAL EXAMPLE — Countdown timer
// ------------------------------------------------------------
function startCountdown(seconds) {
  let remaining = seconds;
  const timer = setInterval(() => {
    console.log(`Time left: ${remaining}s`);
    remaining--;
    if (remaining < 0) {
      clearInterval(timer);
      console.log("Time's up!");
    }
  }, 1000);
  return timer; // return id so it can be cancelled externally
}
// startCountdown(5);
