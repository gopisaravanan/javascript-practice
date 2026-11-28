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