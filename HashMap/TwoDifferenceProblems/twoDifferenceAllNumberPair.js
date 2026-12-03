const twoDifferenceAllNumberPair = (arr, diff) => {
    const hashMap = new Map()
    let result = []
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    for (let [elem, freq] of hashMap) {
        if (diff === 0 && freq >= 2) {
            result.push([elem, elem])
        }
        else if (diff !== 0 && hashMap.has(elem + diff)) {
            result.push([elem, elem + diff])
        }
    }
    return result
}

console.log(twoDifferenceAllNumberPair([2, 3, 6, 1, 4], 1))
console.log(twoDifferenceAllNumberPair([2, 3, 6, 1, 6], 0))