function harfChastotasi(word) {
    let result = {};

    for (let i = 0; i < word.length; i++) {
        let char = word[i];
        
        if (result[char] === undefined) {
            result[char] = 1;
        } else {
            result[char] += 1;
        }
    }

    return result;
}

console.log(harfChastotasi("anna")); 
console.log(harfChastotasi("aab")); 
