// ## 1️⃣ Reverse a String

const str = "javascript";

const reverseStr = (str) => {
    let text = '';
    for(let i = str.length - 1; i >= 0; i--){
        text += str[i]
    }
    return text;

}

console.log(reverseStr(str))

// 2.Check Palindrome

const reverseStr = (string) => {
    let text = '';
    for(let i = string.length - 1 ; i >= 0 ; i--){
        text += string[i]
    }
    return text;
}

const isPalindrome = (string) => {
const reversedString = reverseStr(string);
console.log(reversedString)
return string === reversedString
}


console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false

// 3.Count Character Occurrences (Frequency Count)

const ip = "javascript";

const charCount = (ip) => {
    const map = {};
    for(char of ip){
        map[char] = (map[char] || 0) + 1
    }
    return map;
}
console.log(charCount(ip));

// 4. Remove Duplicates from Array

const arr = [1, 2, 2, 3, 4];


const removeDuplicates = (arr) => {
    const result = [];
    for(let i = 0; i < arr.length; i++){
     if(!result.includes(arr[i])){
        result.push(arr[i])
    }
    }
   
  
return result;
}

// approch2
const removeDuplicates = (arr) => {
    return [...new Set(arr)];
};

console.log(removeDuplicates(arr));