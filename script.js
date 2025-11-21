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
