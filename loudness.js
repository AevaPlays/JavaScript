/*function makeLouder(str){
  let result = "";
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    if (charCode >= 97 && charCode <= 122) {
      const upperCaseCharCode = charCode - 32;
      result += String.fromCharCode(upperCaseCharCode);
    } else {
      result += str.charAt(i);
    }
  }
  return result;
}

function makeQuieter(str){
  let result = "";
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    if (charCode >= 65 && charCode <= 90) {
      const lowerCaseCharCode = charCode + 32;
      result += String.fromCharCode(lowerCaseCharCode);
    } else {
      result += str.charAt(i);
    }
  }
  return result;
}
*/

function makeLouder(str){
  return str.toUpperCase();
}

function makeQuieter(str){
  return str.toLowerCase();
}