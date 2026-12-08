const arr = [0, 1, 2, 3, 4, 5, 7, 8, 9];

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
