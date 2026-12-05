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
