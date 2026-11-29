// reversestring

const text = "javascript"

const reverseString = (text) => {
    let txt = '';
    for(let i = text.length-1; i >= 0; i--){
        txt += text[i]
    }
    return txt;
}


console.log(reverseString(text))

// // check palindrome
// 1.reverse str
// 2.compare the reversed str with actual str

const str = "madam";

const reverseStr = (str) => {
    let text = '';
    for(let i = str.length - 1; i >= 0; i--){
        text += str[i]
    }
    return text;
}

const isPalindrome = (str) => {
const reversedStr = reverseStr(str)
return reversedStr === str
}


console.log(isPalindrome(str))

// 3.Count Character Occurrences (Frequency Count)

const str = "javascript";

const countCharacter = (str) => {
    let map = {};
    for(char of str){
        map[char] = (map[char] || 0) + 1

    }
    return map

}

console.log(countCharacter(str))

// 4.Flatten an Array

const array = [1, [2, [3, [4]], 5]];

const flattenArray = (array) => {
 const result = [];
 for(let item of array) {
    if(Array.isArray(item)){
        result.push(...flattenArray(item))
    }else{
        result.push(item)
    }
 }
 return result;

}

console.log(flattenArray(array))

// 5.Remove Duplicates - 

const arr = [1, 2, 2, 3, 4];

const removeDuplicates = (arr) => {
    const result = [];
    for(let item of arr){
        if(!result.includes(item)){
          result.push(item)
        }

    } 
    return result;

}

console.log(removeDuplicates(arr))

// set approch
const removeDuplicates = (arr) => {
  return [...new Set(arr)]

}

console.log(removeDuplicates(arr))

// 6.First Non-Repeating Character - 

const txt = "aabbccdde";

const firstNonRepeating = (txt) =>{
    let map = {};

    for(let char of txt){
        map[char] = (map[char] || 0) + 1
    }

    for(let char of txt) {
        if(map[char] === 1){
            return char
        }
    }

    return null;

   

}

console.log(firstNonRepeating(txt))

7.//closure

const counter = () => {
    let count = 0;

    return () => {
        count ++
        return count
    }
}

const innerFunc = counter();
console.log(innerFunc())
console.log(innerFunc())
console.log(innerFunc())

// 8.map-polyfill

const arr = [1,2,3,4];

Array.prototype.myMap = function (cb){
    let result = [];
    for(let i= 0; i < this.length; i++){
        result.push(cb(this[i], i, this))
    }
    return result;
}

console.log(arr.myMap(val => val * 2))

// 9.filter-polyfill

const arr = [1,2,3,4];


Array.prototype.myFilter = function (cb) {
    let result = [];
    for(let i = 0; i < this.length; i++){
        if(cb(this[i], i, this )){
            result.push(this[i])
        }
    }
    return result;
}

console.log(arr.myFilter(val => val > 2))

// bubble sort
const arr =[2,8,6,3,5]


const bubbleSort = (arr) => {
    for(let i = 0; i < arr.length; i++){
        for(let j = 0; j < arr.length - i - 1; j++){
            if(arr[j] > arr[j+1]){
            let temp = arr[j]
            arr[j] = arr[j+1]
            arr[j+1]= temp
            }
         
        }
    }
    return arr;

}

console.log(bubbleSort(arr))

// find max and min in an array

const arr = [2,3,24,5,6,7,12,13]


const findMinAndMax = (arr) => {
    let min = arr[0]
    let max = arr[0]
    for(let i = 1; i < arr.length; i++){
        if(arr[i] < min){
            min = arr[i]
        }
        if(arr[i] > max){
            max = arr[i]
        }
    }
    return {
        min,
        max
    }

}

console.log(findMinAndMax(arr))