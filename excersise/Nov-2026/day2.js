const txt = "aabbccdde";


const firstNonRepeatingCharacter = (txt) => {
    const map = {};
    for(let char of txt){
        map[char] = (map[char] || 0) + 1
    }
    for(let char of txt){
        if(map[char] === 1){
            return char
        }
    }

    return null;

}

console.log(firstNonRepeatingCharacter(txt))


// 7. Closure - count

const createCounter = () => {
    let count = 0;

    return () => {
        count++
        return count;
    }
}

const innerFunc = createCounter();
console.log(innerFunc())
console.log(innerFunc())

// 8. Map - polyfill
const arr = [1,2,3,4]


Array.prototype.myMap = function (cb) {
    result = [];
    for(let i = 0; i < this.length; i++){
        result.push(cb(this[i], i, this))
    }
    return result;
}

const test = arr.myMap((val, i, arr) => (
    val * 2
))

console.log(test)

// 9. Filter polyfill

const arr = [1,2,3,4]


Array.prototype.myFilter = function (cb) {
    const result = [];
    for(let i = 0; i < this.length; i++){
        if(cb(this[i], i, this)){
            result.push(this[i])
        }
    }
    return result;
}

const test1 = arr.myFilter((val) => val > 2)

console.log(test1)

// 10. bubble sort
const arr =[2,8,6,3,5]

const bubbleSort = (arr) => {
  for(let i = 0; i < arr.length; i++){
    for(let j = 0; j < arr.length - i - 1; j++){
        if(arr[j] > arr[j + 1]){
            let temp = arr[j];
            arr[j] = arr[j+1]
            arr[j+1] = temp
        }
    }
  }
  return arr;

}

console.log(bubbleSort(arr))


// Two Sum Problem

const arr = [3, 4, 5];
const target = 7;

const twoSum = (arr, target) => {
    for(let i = 0; i < arr.length; i++){
        for(let j = i + 1; j < arr.length; j++ ){
            if(arr[i] + arr[j] === target){
                return [arr[i], arr[j]]
            }
        }
    }
    return null

}

console.log(twoSum(arr, target))


// find max and min in an array

const arr = [2,3,24,5,6,7,12,13]

const findMaxAndMinVal = (arr) => {
    if(!arr.length) return null;

    let maxVal = arr[0];
    let minVal = arr[0];

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > maxVal){
            maxVal = arr[i]
        }
        if(arr[i] < minVal){
            minVal = arr[i]
        }
    }

return {
    max: maxVal,
    min: minVal
};
}

console.log(findMaxAndMinVal(arr))