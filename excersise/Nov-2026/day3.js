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