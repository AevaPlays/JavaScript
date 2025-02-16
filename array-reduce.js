// getTotalFromShoppingBasket: Returns the total price of items in the shopping basket.
function getTotalFromShoppingBasket(basket) {
  return basket.reduce((total, item) => total + item.price, 0);
}

// getAverageAge: Returns the average age from an array of people objects.
function getAverageAge(people) {
  const totalAge = people.reduce((sum, person) => sum + person.age, 0);
  return totalAge / people.length;
}

// concatenateObjects: Converts an array of key-value pairs into a single object where values are stored as arrays.
function concatenateObjects(objects) {
  return objects.reduce((acc, obj) => {
    if (acc[obj.key]) {
      acc[obj.key].push(obj.value);
    } else {
      acc[obj.key] = [obj.value];
    }
    return acc;
  }, {});
}