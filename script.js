// ============================================
// JAVASCRIPT CONTROL FLOW LAB
// Conditional Statements, Loops & Functions
// ============================================

console.log("=".repeat(60));
console.log("🔄 JAVASCRIPT CONTROL FLOW DEMO");
console.log("=".repeat(60));
console.log();

// ============================================
// STEP 2: CONDITIONAL STATEMENTS (if/else if/else)
// ============================================

console.log("🔀 CONDITIONAL STATEMENTS");
console.log("-".repeat(40));
console.log();

// Example 1: Age Check
let age = 18;

console.log("📌 Example 1: Age Check");
console.log(`   Age: ${age}`);

if (age < 13) {
    console.log("   👶 You are a child.");
} else if (age >= 13 && age <= 17) {
    console.log("   🧒 You are a teenager.");
} else if (age >= 18 && age <= 59) {
    console.log("   👨 You are an adult.");
} else {
    console.log("   👴 You are a senior citizen.");
}
console.log();

// Example 2: Grade Calculator
let score = 85;

console.log("📌 Example 2: Grade Calculator");
console.log(`   Score: ${score}`);

if (score >= 90) {
    console.log("   Grade: A - Excellent! 🎉");
} else if (score >= 80) {
    console.log("   Grade: B - Very Good! 👍");
} else if (score >= 70) {
    console.log("   Grade: C - Good! 📚");
} else if (score >= 60) {
    console.log("   Grade: D - Needs Improvement ⚠️");
} else {
    console.log("   Grade: F - Failed ❌");
}
console.log();

// Example 3: Number Check (Positive, Negative, Zero)
let number = -5;

console.log("📌 Example 3: Number Check");
console.log(`   Number: ${number}`);

if (number > 0) {
    console.log("   The number is POSITIVE ➕");
} else if (number < 0) {
    console.log("   The number is NEGATIVE ➖");
} else {
    console.log("   The number is ZERO 0️⃣");
}
console.log();

// Example 4: Even or Odd
let testNumber = 7;

console.log("📌 Example 4: Even or Odd");
console.log(`   Number: ${testNumber}`);

if (testNumber % 2 === 0) {
    console.log(`   ${testNumber} is EVEN`);
} else {
    console.log(`   ${testNumber} is ODD`);
}
console.log();

// Example 5: Day of Week
let dayNumber = 3;

console.log("📌 Example 5: Day of Week");
console.log(`   Day number: ${dayNumber}`);

if (dayNumber === 1) {
    console.log("   Monday - Start of work week 💼");
} else if (dayNumber === 2) {
    console.log("   Tuesday - Keep going! 💪");
} else if (dayNumber === 3) {
    console.log("   Wednesday - Halfway there! 🎯");
} else if (dayNumber === 4) {
    console.log("   Thursday - Almost Friday! ⏰");
} else if (dayNumber === 5) {
    console.log("   Friday - Weekend is coming! 🎉");
} else if (dayNumber === 6) {
    console.log("   Saturday - Enjoy your weekend! 🏖️");
} else if (dayNumber === 7) {
    console.log("   Sunday - Rest and recharge 🔋");
} else {
    console.log("   Invalid day number! Please enter 1-7");
}
console.log();

// ============================================
// STEP 3: LOOPS (for and while)
// ============================================

console.log("🔁 LOOPS");
console.log("-".repeat(40));
console.log();

// Example 1: For Loop - Counting 1 to 5
console.log("📌 Example 1: For Loop - Counting");
console.log("   Counting from 1 to 5:");

for (let i = 1; i <= 5; i++) {
    console.log(`   ${i}`);
}
console.log();

// Example 2: For Loop - Multiplication Table
let tableOf = 5;

console.log(`📌 Example 2: For Loop - Multiplication Table of ${tableOf}`);
console.log(`   ${tableOf} times table:`);

for (let i = 1; i <= 10; i++) {
    let result = tableOf * i;
    console.log(`   ${tableOf} × ${i} = ${result}`);
}
console.log();

// Example 3: For Loop - Array Iteration
let fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

console.log("📌 Example 3: For Loop - Array Iteration");
console.log("   List of fruits:");

for (let i = 0; i < fruits.length; i++) {
    console.log(`   ${i + 1}. ${fruits[i]}`);
}
console.log();

// Example 4: While Loop - Countdown
console.log("📌 Example 4: While Loop - Countdown");
console.log("   Countdown from 5 to 1:");

let countdown = 5;

while (countdown >= 1) {
    console.log(`   ${countdown}...`);
    countdown--;
}
console.log("   Blast off! 🚀");
console.log();

// Example 5: While Loop - Sum of Numbers
console.log("📌 Example 5: While Loop - Sum of Numbers");
console.log("   Sum of numbers from 1 to 10:");

let num = 1;
let sum = 0;

while (num <= 10) {
    sum = sum + num;
    console.log(`   Added ${num}, sum is now ${sum}`);
    num++;
}
console.log(`   Final sum: ${sum}`);
console.log();

// Example 6: Do-While Loop (runs at least once)
console.log("📌 Example 6: Do-While Loop");
console.log("   This loop runs at least once:");

let counter = 1;

do {
    console.log(`   Iteration ${counter}`);
    counter++;
} while (counter <= 3);
console.log();

// ============================================
// STEP 4: FUNCTIONS (Reusable Code)
// ============================================

console.log("📦 FUNCTIONS");
console.log("-".repeat(40));
console.log();

// Example 1: Basic Function - Greeting
function greetUser(name) {
    return `Hello, ${name}! Welcome to JavaScript!`;
}

console.log("📌 Example 1: Greeting Function");
console.log(`   greetUser("Alice") → ${greetUser("Alice")}`);
console.log(`   greetUser("Bob") → ${greetUser("Bob")}`);
console.log();

// Example 2: Function with Multiple Parameters
function addNumbers(a, b) {
    let result = a + b;
    return `${a} + ${b} = ${result}`;
}

console.log("📌 Example 2: Addition Function");
console.log(`   addNumbers(10, 5) → ${addNumbers(10, 5)}`);
console.log(`   addNumbers(25, 30) → ${addNumbers(25, 30)}`);
console.log();

// Example 3: Function with Conditional Logic
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return `${num} is EVEN`;
    } else {
        return `${num} is ODD`;
    }
}

console.log("📌 Example 3: Even/Odd Checker Function");
console.log(`   checkEvenOdd(8) → ${checkEvenOdd(8)}`);
console.log(`   checkEvenOdd(11) → ${checkEvenOdd(11)}`);
console.log();

// Example 4: Function with Loop
function printMultiplicationTable(number, limit = 10) {
    console.log(`   Multiplication table for ${number}:`);
    for (let i = 1; i <= limit; i++) {
        console.log(`   ${number} × ${i} = ${number * i}`);
    }
}

console.log("📌 Example 4: Multiplication Table Function");
console.log("   Calling printMultiplicationTable(3):");
printMultiplicationTable(3);
console.log();

// Example 5: Function Returning Max of Two Numbers
function findMax(a, b) {
    if (a > b) {
        return `${a} is greater than ${b}`;
    } else if (b > a) {
        return `${b} is greater than ${a}`;
    } else {
        return `${a} and ${b} are equal`;
    }
}

console.log("📌 Example 5: Find Maximum Function");
console.log(`   findMax(15, 8) → ${findMax(15, 8)}`);
console.log(`   findMax(4, 12) → ${findMax(4, 12)}`);
console.log(`   findMax(7, 7) → ${findMax(7, 7)}`);
console.log();

// Example 6: Function with Default Parameters
function calculateArea(length, width = 1) {
    let area = length * width;
    if (width === 1) {
        return `Area of square with side ${length} = ${area}`;
    } else {
        return `Area of rectangle ${length} × ${width} = ${area}`;
    }
}

console.log("📌 Example 6: Area Calculator Function");
console.log(`   calculateArea(5) → ${calculateArea(5)}`);
console.log(`   calculateArea(5, 3) → ${calculateArea(5, 3)}`);
console.log();

// Example 7: Function Calling Another Function
function getGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

function displayGrade(name, score) {
    let grade = getGrade(score);
    return `${name} scored ${score} → Grade: ${grade}`;
}

console.log("📌 Example 7: Function Composition");
console.log(`   displayGrade("Alice", 95) → ${displayGrade("Alice", 95)}`);
console.log(`   displayGrade("Bob", 78) → ${displayGrade("Bob", 78)}`);
console.log(`   displayGrade("Charlie", 55) → ${displayGrade("Charlie", 55)}`);
console.log();

// Example 8: Arrow Function (Modern JavaScript)
const square = (x) => {
    return x * x;
};

const isAdult = (age) => age >= 18;

console.log("📌 Example 8: Arrow Functions");
console.log(`   square(6) → ${square(6)}`);
console.log(`   isAdult(16) → ${isAdult(16)}`);
console.log(`   isAdult(20) → ${isAdult(20)}`);
console.log();

// ============================================
// BONUS: Interactive Example (if you want to test with user input)
// ============================================

console.log("=".repeat(60));
console.log("💡 TIP: To test with user input, you can:");
console.log("   1. Use prompt() in a browser")
console.log("   2. Use readline module in Node.js")
console.log("   3. Change the variable values in the code")
console.log("=".repeat(60));
console.log();
console.log("✅ JavaScript Control Flow Lab Complete!");
console.log("🎯 You've learned: Conditional Statements, Loops, and Functions!");