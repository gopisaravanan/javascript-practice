// Best time to buy stocks

const arr = [2, 3, 4, 4, 6];

const maxProfit = (arr) => {
  let min = 0;
  let max = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] - arr[min] > max) {
      max = arr[i] - arr[min];
    } else if (arr[i] < arr[min]) {
      min = i;
    }
  }
  return max;
};

console.log(maxProfit(arr));

// reverse a string

const str = 'javascript';

const reverseStr = (str) => {
  let text = '';

  for (let i = str.length - 1; i >= 0; i--) {
    text += str[i];
  }
  return text;
};

console.log(reverseStr(str));

// check palindrome

const text = 'madam';

const reverseStr = (str) => {
  let text = '';

  for (let i = str.length - 1; i >= 0; i--) {
    text += str[i];
  }
  return text;
};

const isPalindrome = (text) => {
  const reverseString = reverseStr(text);

  return reverseString === text;
};

console.log(isPalindrome(text));

// character occurance
const str = 'saravana';

const characterOccur = (str) => {
  let map = {};

  for (char of str) {
    map[char] = (map[char] || 0) + 1;
  }

  return map;
};

console.log(characterOccur(str));

// flatten array

const arr = [1, [2, [3, [4]], 5]];

const flattenArray = (arr) => {
  const result = [];
  for (item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
};

console.log(flattenArray(arr));

// removeDuplicates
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

// first non repeating character

const txt = 'aabbcdde';

const firstNonRepeat = (txt) => {
  const map = {};

  for (char of txt) {
    map[char] = (map[char] || 0) + 1;
  }
  for (char of txt) {
    if (map[char] === 1) {
      return char;
    }
  }
};

console.log(firstNonRepeat(txt));
