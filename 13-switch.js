// ============================================================
// TOPIC 13 — SWITCH
// ============================================================

// ------------------------------------------------------------
// 1. BASIC SWITCH
// ------------------------------------------------------------
const day = "Wednesday";

switch (day) {
  case "Monday":
    console.log("Start of the work week");
    break;
  case "Wednesday":
    console.log("Midweek!");
    break;
  case "Friday":
    console.log("Almost the weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  default:
    console.log("Just another day");
}

// ------------------------------------------------------------
// 2. WITHOUT BREAK — FALL-THROUGH
// ------------------------------------------------------------
// Without break, execution continues to the next case!
const num = 2;
switch (num) {
  case 1:
    console.log("one");
    // no break — falls through!
  case 2:
    console.log("two");
    // no break — falls through!
  case 3:
    console.log("three");
    break;
  case 4:
    console.log("four"); // won't run
}
// Logs: "two", "three"

// ------------------------------------------------------------
// 3. SWITCH WITH RETURN (inside a function)
// ------------------------------------------------------------
function getDayType(day) {
  switch (day) {
    case "Saturday":
    case "Sunday":
      return "Weekend";
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
      return "Weekday";
    default:
      return "Invalid day";
  }
}
console.log(getDayType("Monday"));   // "Weekday"
console.log(getDayType("Saturday")); // "Weekend"

// ------------------------------------------------------------
// 4. SWITCH vs IF/ELSE — when to use which
// ------------------------------------------------------------
// Use switch when: comparing one variable to many fixed values
// Use if/else when: complex conditions, ranges, multiple variables

// switch is cleaner for this:
// if (color === "red") {...}
// else if (color === "blue") {...}
// else if (color === "green") {...}

// if/else is better for this:
// if (age > 18 && score > 60) {...}
