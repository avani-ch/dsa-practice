const firstNonRepeatingChar = (str) => {
    let hashMap = new Map()
    for (let i = 0; i < str.length; i++) {
        hashMap.set(str[i], (hashMap.get(str[i]) || 0) + 1)
    }
    for (let [char, freq] of hashMap) {
        if (freq === 1) return char
    }
    return "No non-repeating character found"
}

console.log(firstNonRepeatingChar("success"))