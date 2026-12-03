const twoSumAllPairIndex = (arr, sum) => {
    let allIndexPairs = []
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], i)
    }

    for (let [elem, index] of hashMap) {
        if (hashMap.has(sum - elem)) {
            allIndexPairs.push([index, hashMap.get(sum - elem)])
        }
    }
    return allIndexPairs
}

console.log(twoSumAllPairIndex([1, 2, 3, 4, 5, 6], 7))
console.log(twoSumAllPairIndex([3, 3, 3, 4, 4], 6))
console.log(twoSumAllPairIndex([3, 4, 4], 6))
