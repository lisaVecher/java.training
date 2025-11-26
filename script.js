// function getElementHeight(content, padding, border) {
//   const contentH = parseFloat(content);
//   const paddingH = parseFloat(padding);
//   const borderH = parseFloat(border);
//   return contentH + paddingH * 2 + borderH * 2;
// }

// console.log(getElementHeight("100px", "10px", "2px")); // 124

// function checkStorage(available, ordered) {
//   if (ordered === 0) {
//     return "There are no products in the order!";
//   } else if (ordered > available) {
//     return "Your order is too large, there are not enough items in stock!";
//   } else {
//     return "The order is accepted, our manager will contact you";
//   }
// }

// console.log(checkStorage(4, 30));

// function checkPassword(password) {
//   const correctPassword = "jqueryismyjam";
//   return password === correctPassword
//     ? "Access granted"
//     : "Access denied, wrong password!";
// }

// console.log(checkPassword("jqueryismyjam"));

// checkPassword("jqueryismyjam") повертає "Access granted"
// Виклик checkPassword("angul4r1sl1f3") повертає "Access denied, wrong password!"
// Виклик checkPassword("r3actsux") повертає "Access denied, wrong password!"

// const day = 8;

// switch (day) {
//   case 1:
//   case 2:
//   case 3:
//   case 4:
//   case 5:
//     console.log("This is a working day");
//     break;
//   case 6:
//   case 7:
//     console.log("It is a day off");
//     break;
//   default:
//     console.log("Invalid");
// }

function getSubscriptionPrice(type) {
  switch (type) {
    case "starter":
      return 0;
      break;
    case "professional":
      return 20;
      break;
    case "organization":
      return 50;
      break;
    default:
      return "Invalid subscription type!";
  }
}

console.log(getSubscriptionPrice("premium"));

// Виклик getSubscriptionPrice("professional") повертає число 20
// Виклик getSubscriptionPrice("organization") повертає число 50
// Виклик getSubscriptionPrice("starter") повертає число 0
// Виклик getSubscriptionPrice("random") повертає рядок "Invalid subscription type!"
// Виклик getSubscriptionPrice("premium") повертає рядок "Invalid subscription type!"

// function isNumberInRange(start, end, number) {
//   const total = number >= start && number <= end;
//   return total;
// }

// console.log(isNumberInRange(10, 30, 5));

// Виклик isNumberInRange(10, 30, 17) повертає true
// Виклик isNumberInRange(10, 30, 5) повертає false
// Виклик isNumberInRange(20, 50, 24) повертає true
// Виклик isNumberInRange(20, 50, 76) повертає false

function toggleModalVisibility(isVisible) {
  return !isVisible && !isVisible;
}

console.log(toggleModalVisibility(true));

// Виклик toggleModalVisibility(true) повертає false
// Виклик toggleModalVisibility(false) повертає true

function getSubstring(string, length) {
  return string.slice(string, length);
}

console.log(getSubstring("Hello world"));

// Виклик функції getSubstring("Hello world", 3) повертає "Hel"
// Виклик функції getSubstring("Hello world", 5) повертає "Hello"
// Виклик функції getSubstring("Hello world", 8) повертає "Hello wo"
// Виклик функції getSubstring("Hello world", 11) повертає "Hello world"
// Виклик функції getSubstring("Hello world", 0) повертає ""

const str = "Hello world";
const hello = str.slice(0, 5);

console.log(hello);

function checkForName(fullName, firstName) {
  return fullName.toLowerCase().includes(firstName.toLowerCase());
}

console.log(checkForName("Jason Neis", "jAsOn"));

// Виклик функції checkForName("Jason Neis", "Jason") повертає true
// Виклик функції checkForName("Jason Neis", "jAsOn") повертає true
// Виклик функції checkForName("Jason Neis", "Jacob") повертає false
// Виклик функції checkForName("Caty Stars", "Caty") повертає true
// Виклик функції checkForName("Caty Stars", "cAtY") повертає true
// Виклик функції checkForName("Caty Stars", "Andromeda") повертає false

function checkFileExtension(fileName, ext) {
  if (fileName.endsWith(ext)) {
    return "File extension matches";
  } else {
    return "File extension does not match";
  }
}

console.log(checkFileExtension("app.js", ".html"));

// Виклик функції checkFileExtension("styles.css", ".css") повертає "File extension matches"
// Виклик функції checkFileExtension("styles.css", ".js") повертає "File extension does not match"
// Виклик функції checkFileExtension("app.js", ".js") повертає "File extension matches"
// Виклик функції checkFileExtension("app.js", ".html") повертає "File extension does not match"
// Виклик функції checkFileExtension("index.html", ".html") повертає "File extension matches"
// Виклик функції checkFileExtension("index.html", ".css") повертає "File extension does not match"
// Виклик функції checkFileExtension("index.html", ".js") повертає "File extension does not match"

function getFileName(file) {
  const dotIndex = file.indexOf(".");
  if (dotIndex === -1) {
    return file;
  } else return file.slice(0, dotIndex);
}

console.log(getFileName("app"));

// Виклик функції getFileName("styles.css") повертає "styles"
// Виклик функції getFileName("app.js") повертає "app"
// Виклик функції getFileName("app") повертає "app"
// Виклик функції getFileName("index.js") повертає "index"
// Виклик функції getFileName("index.html") повертає "index"
// Виклик функції getFileName("index.css") повертає "index"
// Виклик функції getFileName("index") повертає "index"

function createFileName(name, ext) {
  return `${name.trim()}.${ext}`;
}

console.log(createFileName(" order ", "txt"));

// Виклик функції createFileName(" order ", "txt") повертає "order.txt"
// Виклик функції createFileName("report ", "csv") повертає "report.csv"
// Виклик функції createFileName(" presentation", "xml") повертає "presentation.xml"

// function calculateTotal(number) {
//   let total = 0;
//   let i = 1;

//   while (i <= number) {
//     total += i; // те ж саме, що total = total + i
//     i += 1; // i = i + 1
//   }

//   return total;
// }

// console.log(calculateTotal(24));

// Виклик функції calculateTotal(1) повертає 1
// Виклик функції calculateTotal(3) повертає 6
// Виклик функції calculateTotal(0) повертає 0
// Виклик функції calculateTotal(18) повертає 171
// Виклик функції calculateTotal(24) повертає 300
// Виклик функції calculateTotal() з випадковим числом повертає правильне значення

function calculateTotal(number) {
  let sum = 0;

  for (let b = 0; b <= number; b += 1) {
    sum += b;
  }

  return sum;
}

console.log(calculateTotal());

// Виклик функції calculateTotal(1) повертає 1
// Виклик функції calculateTotal(0) повертає 0
// Виклик функції calculateTotal(7) повертає 28
// Виклик функції calculateTotal(18) повертає 171
// Виклик функції calculateTotal(24) повертає 300
// Виклик функції calculateTotal() з випадковим числом повертає правильне значення

function calculateEvenTotal(number) {
  let sum = 0;

  for (let a = 1; a <= number; a++) {
    if (a % 2 === 0) {
      sum += a;
    }
  }

  return sum;
}

console.log(calculateEvenTotal(18));

// Виклик функції calculateEvenTotal(1) повертає 0
// Виклик функції calculateEvenTotal(3) повертає 2
// Виклик функції calculateEvenTotal(7) повертає 12
// Виклик функції calculateEvenTotal(18) повертає 90
// Виклик функції calculateEvenTotal(27) повертає 182
// Виклик функції calculateEvenTotal() з випадковим числом повертає правильне значення

function sumEvenNumbers(limit, divisor) {
  let count = 0;

  for (let i = 1; i <= limit; i++) {
    if (i % divisor === 0) {
      count += 1;
    }
  }
  return count;
}

console.log(sumEvenNumbers(20, 5));

function findNumber(start, end, divisor) {
  for (let i = start; i <= end; i++) {
    if (i % divisor === 0) {
      return i;
    }
  }
}

console.log(findNumber(6, 9, 4));

// Виклик findNumber(2, 6, 5) повертає 5
// Виклик findNumber(8, 17, 3) повертає 9
// Виклик findNumber(6, 9, 4) повертає 8
// Виклик findNumber(16, 35, 7) повертає 21

// function getExtremeElements(array) {
//   const firstElIndex = array[0];
//   const lastElIndex = array[array.length - 1];

//   return [firstElIndex, lastElIndex];
// }

// console.log(getExtremeElements(["Earth", "Mars", "Venus"]));

// Виклик getExtremeElements([1, 2, 3, 4, 5]) повертає [1, 5]
// Виклик getExtremeElements(["Earth", "Mars", "Venus"]) повертає ["Earth", "Venus"]
// Виклик getExtremeElements(["apple", "peach", "pear", "banana"]) повертає ["apple", "banana"]

// function getEdges(array) {
//   const first = array[0];
//   const last = array[array.length - 1];

//   return [first, last];
// }

// console.log(getEdges([1, 2, 3, 4, 5, 6]));

// function getMiddleThree(array) {
//   return array.slice(2, 5);
// }

// console.log(getMiddleThree([5, 10, 15, 20, 25, 30, 35]));

// let value;
// console.log(typeof value);
