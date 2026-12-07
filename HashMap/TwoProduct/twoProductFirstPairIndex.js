const twoProductFirstPairIndex = (arr, product) => {
    const hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (hashMap.has(product / arr[i])) return [hashMap.get(product / arr[i]), i]
        hashMap.set(arr[i], i)
    }
    return "No pair found"
}

console.log(twoProductFirstPairIndex([2, 4, 6, 3, 8], 24))
console.log(twoProductFirstPairIndex([2, 4, 6, 3, 8], 0))
console.log(twoProductFirstPairIndex([2, 4, 6, 3, 8, 0], 0))