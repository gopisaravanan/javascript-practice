const arr = [6, 1, 4, 3, 7, 2];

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
