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
