function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

const a = 1;
const b = 3;

const aPlusB = add(a, b);
const aMinusB = subtract(a, b);
const aTimesB = multiply(a, b);

console.log(aPlusB);
console.log(aMinusB);
console.log(aTimesB);
