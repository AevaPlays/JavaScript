const getFirstElement = (input) => getElementByIndex(input, 0);

const getLastElement = (input) => getElementByIndex(input, input.length - 1);

const getElementByIndex = (input, index) => {
  if (input && index >= 0 && index < input.length) {
    return input[index];
  }
  return undefined;
};

const arr = [10, 20, 30, 40];
const str = "hello";

console.log(getFirstElement(arr));
console.log(getLastElement(arr));
console.log(getElementByIndex(arr, 2));

console.log(getFirstElement(str));
console.log(getLastElement(str));
console.log(getElementByIndex(str, 1));
console.log(getElementByIndex(str, 5));
