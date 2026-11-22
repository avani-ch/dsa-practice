const maxFrequencySum = (str) => {
    let letterMap = new Map()
    let maxVowel = 0
    let maxConsonent = 0
    for (let i = 0; i < str.length; i++) {
        if (letterMap.has(str[i])) {
            letterMap.set(str[i], letterMap.get(str[i]) + 1)
        }
        else {
            letterMap.set(str[i], 1)
        }
    }
    for ([char, frequency] of letterMap) {
        if ("aeiou".includes(char)) {
            maxVowel = Math.max(frequency, maxVowel)
        }
        else {
            maxConsonent = Math.max(frequency, maxConsonent)
        }
    }
    return maxVowel + maxConsonent
}

console.log(maxFrequencySum("successes"))