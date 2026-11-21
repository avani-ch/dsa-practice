const lengthOfLastWord = (str) => {
    let count = 0
    let n = str.length - 1
    while (n >= 0) {
        if (str[n] === " ") n--;
        else break
    }
    while (n >= 0) {
        if (str[n] !== " ") {
            n--;
            count++
        }
        else break
    }

    return count
}

console.log(lengthOfLastWord("Hello World"))
console.log(lengthOfLastWord("  Hello World  "))