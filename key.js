//get the value from an object using a key
const getValueFromKey = (obj, key) => {
  return obj.hasOwnProperty(key) ? obj[key] : undefined;
};

//set a key-value pair and return a new object
const setValueForKey = (obj, keyValue) => {
  return { ...obj, ...keyValue };
};

const location = {
  city: 'Tallinn',
  country: 'Estonia',
};