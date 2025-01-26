function sliceFunc(arr, start, end) {

  if (typeof arr !== 'string' && !Array.isArray(arr)) {
    return '';
  }

  const startIndex = arr.indexOf(start);
  const endIndex = arr.lastIndexOf(end);

  if (startIndex === -1 || endIndex === -1 || startIndex > endIndex) {
    return Array.isArray(arr) ? [] : '';
  }

  return Array.isArray(arr)
    ? arr.slice(startIndex, endIndex + 1)
    : arr.slice(startIndex, endIndex + 1);
}
