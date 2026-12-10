const counter = function () {
  let count = 0;

  return () => {
    return ++count;
  };
};

const innerFunc = counter();
console.log(innerFunc());
console.log(innerFunc());
console.log(innerFunc());

// map polyfill
Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

const arr = [1, 2, 3];

console.log(arr.myMap((val) => val * 2));

// bubblesort
const arr = [6, 3, 7, 1, 9, 2, 8];

const bubbleSort = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
};

console.log(bubbleSort(arr));

// two sum

const arr = [2, 4, 1, 6, 3];
const target = 10;

const twoSum = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];
      }
    }
  }

  return null;
};

console.log(twoSum(arr));
