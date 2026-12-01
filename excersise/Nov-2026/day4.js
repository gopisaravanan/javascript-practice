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
