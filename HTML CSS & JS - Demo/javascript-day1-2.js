"use strict"; 
// "use strict" makes JS more secure by preventing bad practices 
// (e.g., using variables without declaring them).

// =============================
// ✅ Functions
// =============================
function Mult(a, b) {
    return a * b;
}
console.log("Mult(4,4) = " + Mult(4, 4));  // Output: 16

function Trainees(trainee) {
    document.writeln("<br>Welcome " + trainee); // Writes directly to the page
}
Trainees("Reema");


// =============================
// 📌 Variables (let, const, var)
// =============================

// let → block-scoped (recommended)
let traineeName = "Asalla";
traineeName = "Shahed"; // can be reassigned
console.log("Trainee: " + traineeName);

// const → constant (cannot be reassigned)
const PI = 3.14;
console.log("PI: " + PI);

// var → function-scoped (older way, avoid using)
var name = "Reema";
console.log("Name: " + name);


// =============================
// 📌 Output Methods
// =============================
console.log("Output in Console");
document.write("<br>Output on Page");
// alert("Alert Box Example"); // Uncomment to show alert


// =============================
// 📌 Conditional Statements
// =============================
let score = 80;

if (score >= 90) {
    console.log("Excellent");
} else if (score >= 80) {
    console.log("Very Good");
} else {
    console.log("Needs Improvement");
}

// Switch
let day = 5;
switch (day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
    case 4:
    case 5:
    case 6:
    case 7:
        console.log("Other Day");
        break;
    default:
        console.log("Out of Range");
}


// =============================
// 📌 Loops
// =============================

// For loop
for (let i = 0; i < 3; i++) {
    console.log("For loop: hi " + i);
}

// For..in → loop over object properties
let trainee = {
    name: "Hussam",
    age: 21,
    city: "Amman",
    uni: "JUST"
};
for (let key in trainee) {
    console.log(key + " : " + trainee[key]);
}

// While loop
let x = 0;
while (x < 2) {
    console.log("While loop: " + x);
    x++;
}

// Do..while loop
let y = 0;
do {
    console.log("Do..while loop: " + y);
    y += 2;
} while (y < 3);


// =============================
// 📌 Break & Continue
// =============================

for (let i = 0; i < 5; i++) {
    if (i === 3) break;
    console.log("Break example: " + i);
}

for (let i = 0; i < 5; i++) {
    if (i === 3) continue;
    console.log("Continue example: " + i);
}


// =============================
// 📌 Arrays
// =============================
let students = ["Hussam", "Shahed", "Ahmad", "Asalla"];
console.log("First student: " + students[0]);

students.push("Maher");       // add to end
students.unshift("Raghad");   // add to start
students.pop();               // remove last
students.shift();             // remove first

students.forEach(s => console.log("Student: " + s));

students.sort();
console.log("Sorted: " + students);

students.reverse();
console.log("Reversed: " + students);
