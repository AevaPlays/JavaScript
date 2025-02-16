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