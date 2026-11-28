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