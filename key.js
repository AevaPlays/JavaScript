//get the value from an object using a key
const getValueFromKey = (obj, key) => {
  return obj.hasOwnProperty(key) ? obj[key] : undefined;
};

//set a key-value pair and return a new object
const addKeyValuePairs = (obj, keyValue) => {
  
  const deepcopy_obj = JSON.parse(JSON.stringify(obj));
  const deepcopy_keyValue = JSON.parse(JSON.stringify(keyValue));
  const deepcopy = {...deepcopy_obj, ...deepcopy_keyValue};

  return deepcopy;
  
};

// const addKeyValuePairs = (obj, keyValue) => {
//   return {...JSON.parse(JSON.stringify(obj), ...JSON.parse(JSON.stringify(keyValue))};
// };