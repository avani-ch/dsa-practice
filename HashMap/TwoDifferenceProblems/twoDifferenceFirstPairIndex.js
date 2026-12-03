const twoDifferenceFirstPairIndex = (arr, diff) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (hashMap.has(arr[i] + diff)) return [hashMap.get(arr[i] + diff), i]
        hashMap.set(arr[i], i)
    }
    return "No Pair Found"
}

console.log(twoDifferenceFirstPairIndex([2, 3, 6, 1, 4], 1))
console.log(twoDifferenceFirstPairIndex([2, 3, 6, 1, 4], 0))