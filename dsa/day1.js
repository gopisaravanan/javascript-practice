const arr = [0, 1, 2, 3, 4, 6, 7, 8];

const findMissingNum = (arr) => {
  let n = arr.length;
  let totalSum = (n * (n + 1)) / 2;
  let partialSum = 0;
  for (let i = 0; i < arr.length; i++) {
    partialSum = partialSum + arr[i];
  }
  return totalSum - partialSum;
};

console.log(findMissingNum(arr));

// max profit - stock

const arr = [5, 1, 6, 7, 3];

const maxProfit = (arr) => {
  let min = 0;
  let max = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] - arr[min] > max) {
      console.log(arr[i] - arr[min], 'max');
      max = arr[i] - arr[min];
    } else if (arr[i] < arr[min]) {
      console.log(arr[i], 'min');
      min = arr[i];
    }
  }
  return max;
};

console.log(maxProfit(arr));
