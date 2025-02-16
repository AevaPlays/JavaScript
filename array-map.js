// convert2DArrayToObjectArray: Converts a 2D array to an array of objects.
function convert2DArrayToObjectArray(data) {
  return data.map(item => {
    const obj = {};
    obj[item[0]] = item[1];
    return obj;
  });
}

// convertArrayOfObjectsToStrings: Converts an array of objects to an array of formatted strings.
function convertArrayOfObjectsToStrings(objects) {
  return objects.map(obj => {
    // Convert the object to a string by joining its key-value pairs with capitalized keys
    return Object.entries(obj)
      .map(([key, value]) => {
        // Capitalize the first letter of each key
        const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
        return `${capitalizedKey}: ${value}`;
      })
      .join(", ");
  });
}

// concatenateStrings: Concatenates strings that are longer than the given max length and adds ellipsis.
function concatenateStrings(strings, maxLength) {
  return strings.map(str => {
    if (str.length > maxLength) {
      return str.slice(0, maxLength) + "...";
    }
    return str;
  });
}
