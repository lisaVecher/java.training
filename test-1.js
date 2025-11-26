let username = "Nata";
let age = 32;
let isStudent = true;

console.log(typeof username);
console.log(typeof age);
console.log(typeof isStudent);

// 2222222222222222222222222222222

const firstName = "Nata";
const favouriteLanguage = "JavaScript";

const messag1 =
  "My name is " + firstName + " my favorite language is " + favouriteLanguage;

const messag2 = `My nsme is ${firstName} my favorite language is ${favouriteLanguage}`;

console.log(messag1);
console.log(messag2);

// 33333333333333333333333333333333333

const product = "Repair droid";

console.log(product.length, product[0], product[product.length - 1]);

// 444444444444444444444444444444444444

const number = Number.parseInt("25px");
const add = number + 10;

console.log(add);

// 5555555555555555555555555555555555555

let counter = 0;
counter = 5 + counter;
counter += 1;

console.log(counter);

// 666666666666666666666666666666666666

let num = 8.7569;

console.log(Math.floor(8.7569));
console.log(Math.ceil(8.7569));
console.log(Math.round(8.7569));
console.log(num.toFixed(2));

// 777777777777777777777777777777777777

const zeroTwo = (0.1 + 0.2).toFixed(1);

console.log(zeroTwo);

const zeroOne = (0.1 * 10 + 0.2 * 10) / 10;

console.log(zeroOne);

// 88888888888888888888888888888888888

function sayHello(name) {
  return `Hello, ${name}!`;
}

console.log(sayHello("Nadiya"));
console.log(sayHello("Serhii"));
console.log(sayHello("Nataliia"));
console.log(sayHello("Liza"));

// 99999999999999999999999999999999999

function calculateTotal(price, quantity) {
  const total = price * quantity;
  return total;
}

console.log(calculateTotal(8, 10));
console.log(calculateTotal(70, 50));
console.log(calculateTotal(58, 19));
console.log(calculateTotal(3, 4));

// 101010101010101010101010101010101010

// const greeting = "Hello from global";

// function printGreeting(greeting) {
//   const localG = greeting;
//   const innerMessage = "Hello from function";
//   return localG;
// }
// console.log(innerMessage);

// ;lkjhg
const word = "Developer";
// твій код
// let totalW = word[0], word[word.length - 1];

console.log(word[0], word[word.length - 1]);

const a = "I am";
const b = "learning";
const c = "JavaScript";
const result = `${a} ${b} ${c}`;

console.log(result);

// ijhgfds

function getLastChar(str) {
  return str[str.length - 1];
}

console.log(getLastChar("Hello"));

// 6.3
// function convertToNumber(value) {
//   return Number(value);
// }

// console.log(convertToNumber(true));

// 6.4
function addTen(value) {
  const totalN = Number.parseInt(value);
  return totalN + 10;
}

console.log(addTen("30px"));
