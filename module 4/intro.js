// =========================================
// JavaScript Strings Assignment
// =========================================

// 1. What is a String?
// A string is a sequence of characters used to represent text.
// Example: "Hello World", "JavaScript", "Muhammad Sani"

// 2. Why are Strings Immutable?
// Strings are immutable, which means they cannot be changed after they are created.
// Any string method returns a new string instead of changing the original one.

// Example
let word = "JavaScript";
let newWord = word.toUpperCase();

console.log("Original String:", word);
console.log("New String:", newWord);

// =========================================
// 3. Difference Between slice() and substring()
// =========================================

// slice() can use negative indexes.
let text = "JavaScript";

console.log("Using slice():", text.slice(4));
console.log("Using slice() with negative index:", text.slice(-6));

// substring() cannot use negative indexes.
console.log("Using substring():", text.substring(4));
console.log("Using substring() with negative index:", text.substring(-6));

// =========================================
// 4. Student Names
// =========================================

let studentNames = ["Muhammad Sani", "Aisha", "David", "John", "Fatima"];

console.log("\n STUDENT NAMES ");

for (let i = 0; i < studentNames.length; i++) {
  console.log("Name:", studentNames[i]);
  console.log("Uppercase:", studentNames[i].toUpperCase());
  console.log("Length:", studentNames[i].length);
}

// =========================================
// 5. Username Generator
// =========================================

let firstName = "Muhammad";
let lastName = "Sani";

let username = firstName.toLowerCase() + lastName.toLowerCase();

console.log("\n USERNAME GENERATOR ");
console.log("Username:", username);

// =========================================
// 6. Certificate Message
// =========================================

let studentName = "Muhammad Sani";
let course = "JavaScript";
let school = "Marusoft Technologies";

let certificate = `

        CERTIFICATE OF COMPLETION


This certificate is proudly awarded to

${studentName}

for successfully completing the

${course}

course at

${school}.

Congratulations on your achievement!

`;

console.log(certificate);
