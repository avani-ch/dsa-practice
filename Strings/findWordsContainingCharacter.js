const findWordsContainingCharacterOne = (words, x) => {
    return words.map((word, index) => {
        if (word.includes(x)) return index
    }).filter((word) => word !== undefined)
}

const findWordsContainingCharacterTwo = (words, x) => {
    let res = []
    for (let i = 0; i < words.length; i++) {
        if (words[i].includes(x)) {
            res.push(i)
        }
    }
    return res
}

const findWordsContainingCharacterThree = (words, x) => {
    let res = []
    for (let i = 0; i < words.length; i++) {
        for (let j = 0; j < words[i].length; j++) {
            if (words[i][j] === x) {
                res.push(i)
                break
            }
        }
    }
    return res
}


console.log(findWordsContainingCharacterOne(["abc", "def", "aaa", "bjm"], "a"))
console.log(findWordsContainingCharacterTwo(["abc", "def", "aaa", "bjm"], "a"))
console.log(findWordsContainingCharacterThree(["abc", "def", "aaa", "bjm"], "a"))