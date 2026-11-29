const allRepeatingElements = (arr) => {
    let hashMap = new Map()
    let repeatingElements = []
    let seen = new Set()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
        if (hashMap.get(arr[i]) > 1 && !seen.has(arr[i])) {
            repeatingElements.push(arr[i])
            seen.add(arr[i])
        }
    }
    return repeatingElements
}

console.log(allRepeatingElements([1, 6, 3, 2, 1, 9, 4, 3, 1]))