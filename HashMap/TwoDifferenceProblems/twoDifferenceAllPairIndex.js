const twoDifferenceAllPairIndex = (arr, diff) => {
    let hashMap = new Map()
    let result = []
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], [...hashMap.get(arr[i]) || [], i])
    }

    for (let i = 0; i < arr.length; i++) {
        let target = arr[i] + diff

        if (hashMap.has(target)) {
            for (let index of hashMap.get(target)) {
                if (i < index) result.push([i, index])
            }
        }
    }
    return result
}

console.log(twoDifferenceAllPairIndex([2, 3, 6, 1, 4], 1))
console.log(twoDifferenceAllPairIndex([2, 3, 6, 1, 6, 6], 0))