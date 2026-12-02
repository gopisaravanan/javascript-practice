const text = 'jjavascript';

const nonRepeatingChar = (text) => {
  let map = {};
  for (char of text) {
    map[char] = (map[char] || 0) + 1;
  }

  for (char of text) {
    if (map[char] === 1) {
      return char;
    }
  }

  return null;
};

console.log(nonRepeatingChar(text));

// flatten array

const arr = [1, [2, [3, [4]], 5]];

const falttenArray = (arr) => {
  let result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      result.push(...falttenArray(item));
    } else {
      result.push(item);
    }
  }
  return result;
};

console.log(falttenArray(arr));

// remove duplicates
const arr = [1, 2, 2, 3, 4];

const removeDuplicates = (arr) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
};

console.log(removeDuplicates(arr));

// set approch
const removeDuplicates = (arr) => {
  return [...new Set(arr)];
};

console.log(removeDuplicates(arr));

const counter = () => {
  let count = 0;

  return () => {
    count++;
    return count;
  };
};

const innerFunc = counter();
console.log(innerFunc());
console.log(innerFunc());
