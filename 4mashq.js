function anagram(word1,word2){
    sortedWord1 = word1.toLowerCase()
    sortedWord2 = word2.toLowerCase()

    if(word1.length !== word2.length){
        return false
    }
    sortedWord1 = word1.split('').sort()
    sortedWord2 = word2.split('').sort()

    return sortedWord1.join('') === sortedWord2.join('')
}

console.log(anagram("olma","maol"))
