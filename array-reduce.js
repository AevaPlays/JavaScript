// getTotalFromShoppingBasket: Returns the total price of items in the shopping basket.
function getTotalFromShoppingBasket(basket) {
  // Ensuring that if the basket is empty, it returns 0 instead of NaN
  return basket.reduce((total, item) => {
    // Check if item.price is a valid number before adding
    return total + (typeof item.price === 'number' && !isNaN(item.price) ? item.price : 0);
  }, 0);
}

// getAverageAge: Returns the average age from an array of people objects.
function getAverageAge(people) {
  // Ensuring valid input and that we avoid division by zero (empty array)
  if (people.length === 0) return 0;
  
  const totalAge = people.reduce((sum, person) => {
    return sum + (typeof person.age === 'number' && !isNaN(person.age) ? person.age : 0);
  }, 0);
  
  return totalAge / people.length;
}

// concatenateObjects: Converts an array of key-value pairs into a single object where values are stored as arrays.
function concatenateObjects(objects) {
  return objects.reduce((acc, obj) => {
    if (obj.key && obj.value !== undefined) {
      if (acc[obj.key]) {
        acc[obj.key].push(obj.value);
      } else {
        acc[obj.key] = [obj.value];
      }
    }
    return acc;
  }, {});
}