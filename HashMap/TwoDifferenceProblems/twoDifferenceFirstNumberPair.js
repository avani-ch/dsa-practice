const twoDifferenceFirstNumberPair = (arr, diff) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (hashMap.has(arr[i] + diff)) return [arr[i], arr[i] + diff]
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)

    }
    return "No pair found"
}

console.log(twoDifferenceFirstNumberPair([2, 3, 6, 1, 4], 1))
console.log(twoDifferenceFirstNumberPair([2, 3, 6, 1, 4], 0))