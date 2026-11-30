const elementsOccuringKTimes = (arr, k) => {
    let result = []
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }
    for (let [char, freq] of hashMap) {
        if (freq === k) {
            result.push(char)
        }
    }
    return result
}

console.log(elementsOccuringKTimes([2, 3, 5, 1, 2, 6, 3, 2, 4], 3))