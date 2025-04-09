/*
// filterOutOddNumbers: Removes all odd numbers from the array.
function filterOutOddNumbers(numbers) {
  return numbers.filter(num => num % 2 === 0);
}

// filterObjectsByNameLength: Filters out objects with names longer than the specified length.
function filterObjectsByNameLength(objects, maxLength) {
  return objects.filter(obj => obj.name.length <= maxLength);
}

// compoundFilter: Filters products based on the provided criteria.
function compoundFilter(products) {
  return products.filter(product => {
    const isCodeValid = product.code.length > 5;
    const isCategoryValid = !product.category.includes("special");
    const isPriceValid = product.price > 50;
    const isLocationValid = product.location !== "Underground";

    return isCodeValid && isCategoryValid && isPriceValid && isLocationValid;
  });
}
  */

const nums = [1, 2, 3, 4, 5, 6, 7, 8];
const names = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
]
const products = [
  {
    code: "ABC123",
    category: "electronics",
    price: 75,
    location: "Store",
  },
  {
    code: "XYZ456",
    category: "clothing",
    price: 30,
    location: "Mall",
  },
  {
    code: "PQR789",
    category: "special items",
    price: 60,
    location: "Underground",
  },
  {
    code: "LMN012",
    category: "accessories",
    price: 90,
    location: "Street",
  },
]

function filterOutOddNumbers(nums) {

  return nums.filter((nums) => nums%2 === 0);
}

function filterObjectsByNameLength(name, max_len) {

  return names.filter((names) => names.name.length <= max_len);
}

function compoundFilter(products) {
  return products.filter((products) =>
  
    products.code.length > 5 &&
    !products.category.includes("special") &&
    products.price > 50 &&
    products.location !== "Underground"
  )
  
}

console.log(filterOutOddNumbers(nums))
console.log(filterObjectsByNameLength(names, 5));
console.log(compoundFilter(products))