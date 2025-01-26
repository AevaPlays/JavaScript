function sumNestedArray(arr) {
  const flattened = arr.flat(Infinity).filter(item => typeof item === 'number');
  
  return flattened.reduce((sum, num) => sum + num, 0);
}
