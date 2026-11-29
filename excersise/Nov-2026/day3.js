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

