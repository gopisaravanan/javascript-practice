// 26. Remove Duplicates from Sorted Array

// Example 1:

// Input: nums = [1,1,2]
// Output: 2, nums = [1,2,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
// It does not matter what you leave beyond the returned k (hence they are underscores).

const nums = [1, 1, 2];

const removeDuplicates = (nums) => {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > nums[k]) {
      k = k + 1;
      nums[k] = nums[i];
    }
  }
  return k + 1;
};

console.log(removeDuplicates(nums));

// 27. Remove Element

// Example 1:

// Input: nums = [3,2,2,3], val = 3
// Output: 2, nums = [2,2,_,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 2.
// It does not matter what you leave beyond the returned k (hence they are underscores).

// Example 2:

// Input: nums = [0,1,2,2,3,0,4,2], val = 2
// Output: 5, nums = [0,1,4,0,3,_,_,_]

// const nums = [3,2,2,3];
// const val = 3;

const nums = [0, 1, 2, 2, 3, 0, 4, 2];
const val = 2;

const removeElement = (nums, val) => {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] != val) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
};

console.log(removeElement(nums, val));
