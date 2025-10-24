// ===============================
// 1. addTwoNumbers
// ===============================
function addTwoNumbers(a, b) {
  return a + b;
}
console.log(addTwoNumbers(5, 3)); // 8

// ===============================
// 2. subtractNumbers
// ===============================
function subtractNumbers(a, b) {
  return a - b;
}
console.log(subtractNumbers(10, 4)); // 6

// ===============================
// 3. multiplyNumbers
// ===============================
function multiplyNumbers(a, b) {
  return a * b;
}
console.log(multiplyNumbers(6, 7)); // 42

// ===============================
// 4. divideNumbers
// ===============================
function divideNumbers(a, b) {
  return a / b;
}
console.log(divideNumbers(20, 4)); // 5

// ===============================
// 5. getRemainder
// ===============================
function getRemainder(a, b) {
  return a % b;
}
console.log(getRemainder(10, 3)); // 1

// ===============================
// 6. isPositive
// ===============================
function isPositive(num) {
  return num > 0 ? "Positive" : "Not Positive";
}
console.log(isPositive(10)); // Positive

// ===============================
// 7. isNegative
// ===============================
function isNegative(num) {
  return num < 0 ? "Negative" : "Not Negative";
}
console.log(isNegative(-5)); // Negative

// ===============================
// 8. checkEven
// ===============================
function checkEven(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEven(8)); // Even

// ===============================
// 9. isEqual
// ===============================
function isEqual(a, b) {
  return a === b ? "Equal" : "Not Equal";
}
console.log(isEqual(4, 4)); // Equal

// ===============================
// 10. compareNumbers
// ===============================
function compareNumbers(a, b) {
  return a > b ? "Greater" : "Smaller";
}
console.log(compareNumbers(9, 3)); // Greater

// ===============================
// 11. getFullName
// ===============================
function getFullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(getFullName("shayan", "khan")); 
function getGrade(score) {
  return score >= 40 ? "Pass" : "Fail";
}
console.log(getGrade(75)); 
function isTeenager(age) {
  return age >= 13 && age <= 19 ? "Teenager" : "Not a Teenager";
}
console.log(isTeenager(16)); 
function greetUser(name) {
  return "Hello, " + name + "!";
}
console.log(greetUser("Ahmed")); 
function isEligibleToVote(age) {
  return age >= 18 ? "Eligible" : "Not Eligible";
}
console.log(isEligibleToVote(20)); 
function findAbsoluteValue(num) {
  if (num < 0) {
    return -num;
  } else {
    return num;
  }
}
console.log(findAbsoluteValue(-9)); 
function checkTemperature(temp) {
  if (temp > 30) {
    return "Hot";
  } else if (temp < 10) {
    return "Cold";
  } else {
    return "Normal";
  }
}
console.log(checkTemperature(25)); 
function getTriangleType(a, b, c) {
  if (a === b && b === c) {
    return "Equilateral";
  } else if (a === b || b === c || a === c) {
    return "Isosceles";
  } else {
    return "Scalene";
  }
}
console.log(getTriangleType(3, 3, 3)); 
function calculateDiscountedPrice(price, discountPercent) {
  let discount = (price * discountPercent) / 100;
  return price - discount;
}
console.log(calculateDiscountedPrice(1000, 20)); 
function isPasswordValid(password) {
  return password.length >= 8 ? "Valid Password" : "Too Short";
}
console.log(isPasswordValid("abc12345")); // Valid Password
