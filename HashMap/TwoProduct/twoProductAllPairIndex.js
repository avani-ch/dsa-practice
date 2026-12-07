// come back
const twoProductAllPairIndex = (arr, product) => {
    let hashMap = new Map()
    let result = []
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], i)
    }

    for (let i = 0; i < arr.length; i++) {
        if (hashMap.get(product / arr[i]) > 0) {
            result.push([i, hashMap.get(product / arr[i])])
            hashMap.set(product / arr[i], hashMap.get(product / arr[i]) - 1)
        }
    }

    return result
}

console.log(twoProductAllPairIndex([2, 4, 6, 3, 8], 24))
console.log(twoProductAllPairIndex([2, 4, 6, 3, 8], 0))
console.log(twoProductAllPairIndex([2, 4, 6, 3, 8, 0], 0))