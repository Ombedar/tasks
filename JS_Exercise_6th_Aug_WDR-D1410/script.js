// 1. Greet the User
let name = prompt("What is your name?");
alert(`Hello, ${name}!`);
console.log(`User's name is ${name}`);
// 2. Simple Calculator
let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));

console.log(`Sum: ${num1 + num2}`);
console.log(`Difference: ${num1 - num2}`);
console.log(`Product: ${num1 * num2}`);
console.log(`Quotient: ${num1 / num2}`);
// Part B: Conditional Statements
// ✅ 1. Age Checker
let age = parseInt(prompt("Enter your age:"));

if (age < 18) {
  alert("You are a minor");
} else if (age <= 60) {
  alert("You are an adult");
} else {
  alert("You are a senior citizen");
}
// ✅ 2. Number Guessing Game
let secret = 7;
let guess1 = parseInt(prompt("Guess the secret number (1-10):"));

if (guess1 < secret) {
  alert("Too low");
} else if (guess1 > secret) {
  alert("Too high");
} else {
  alert("Correct!");
}
// Part C: Loops
// ✅ 1. Print 1 to 10

for (let i = 1; i <= 10; i++) {
  console.log(i);
}
// 2. Multiplication Table

let number = parseInt(prompt("Enter a number for its multiplication table:"));

for (let i = 1; i <= 10; i++) {
  console.log(`${number} x ${i} = ${number * i}`);
}
// 3. Sum of Even Numbers (1–100)
let sum = 0;
for (let i = 2; i <= 100; i += 2) {
  sum += i;
}
console.log(`Sum of even numbers from 1 to 100: ${sum}`);

// Part D: Arrays & Methods
// ✅ 1. Shopping List
let shoppingList = ["Milk", "Bread", "Eggs", "Butter", "Rice"];
shoppingList.push("Juice");
shoppingList.pop();
console.log("Final Shopping List:", shoppingList);


// ✅ 2. Reverse an Array
let numbers = [1, 2, 3, 4, 5];
console.log("Reversed Array:", numbers.reverse());


// Search in Array
let colors = ["red", "blue", "green"];
let userColor = prompt("Enter a color to search:");

if (colors.includes(userColor.toLowerCase())) {
  alert(`${userColor} is in the list.`);
} else {
  alert(`${userColor} is not in the list.`);
}

// Bonus Challenges
// ✅ 1. FizzBuzz (1–30)

for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 2. Palindrome Checker
let word = prompt("Enter a word:");
let reversed = word.split('').reverse().join('');

if (word === reversed) {
  alert(`${word} is a palindrome.`);
} else {
  alert(`${word} is not a palindrome.`);
}
// Mini Projects
// ✅ 1. Quiz App

let questions = [
  "What is the capital of India?",
  "Which planet is known as the Red Planet?",
  "Who wrote 'Hamlet'?",
  "What is 5 + 3?",
  "Which language runs in a browser?"
];

let options = [
  ["Delhi", "Mumbai", "Kolkata", "Chennai"],
  ["Earth", "Mars", "Jupiter", "Venus"],
  ["Shakespeare", "Dickens", "Tolkien", "Rowling"],
  ["6", "7", "8", "9"],
  ["Python", "Java", "C++", "JavaScript"]
];

let answers = [0, 1, 0, 2, 3]; // correct option indices
let score = 0;

for (let i = 0; i < questions.length; i++) {
  let userAnswer = parseInt(prompt(`${questions[i]}\n0: ${options[i][0]}\n1: ${options[i][1]}\n2: ${options[i][2]}\n3: ${options[i][3]}`));
  if (userAnswer === answers[i]) {
    score++;
  }
}

alert(`Your score is ${score} out of ${questions.length}`);


// 2. Number Guessing Game (1–100)
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guess;

do {
  guess = parseInt(prompt("Guess a number between 1 and 100:"));
  attempts++;

  if (guess < secretNumber) {
    alert("Too low");
  } else if (guess > secretNumber) {
    alert("Too high");
  } else {
    alert(`Correct! You guessed it in ${attempts} attempts.`);
  }
} while (guess !== secretNumber);
