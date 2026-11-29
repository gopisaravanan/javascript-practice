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