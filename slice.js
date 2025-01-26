
function sliceFunc(arr, start, end) {

    const startIndex = arr.indexOf(start);
    const endIndex = arr.lastIndexOf(end);

    if (startIndex === -1 || endIndex === -1 || startIndex > endIndex) {
        return [];
    }

    return arr.slice(startIndex, endIndex + 1);
}

const animals = ['ant', 'bison', 'camel', 'duck', 'elephant'];
console.log(sliceFunc(animals, 'bison', 'duck')); // ['bison', 'camel', 'duck']

const stringExample = 'abcdefg';
console.log(sliceFunc(stringExample, 'b', 'f')); // ['b', 'c', 'd', 'e', 'f']