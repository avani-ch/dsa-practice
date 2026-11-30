const firstRepeatingChar = (str) => {
    let hashMap = new Map()
    for (let i = 0; i < str.length; i++) {
        hashMap.set(str[i], (hashMap.get(str[i]) || 0) + 1)
        if (hashMap.get(str[i]) >= 2) return str[i]
    }
    return "No repeating character found"

}

console.log(firstRepeatingChar("success"))