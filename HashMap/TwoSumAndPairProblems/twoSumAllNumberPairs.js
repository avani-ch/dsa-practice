const twoSumAllNumberPairs = (arr, sum) => {
    let hashMap = new Map()
    let numberPairs = []
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    for (let [elem, freq] of hashMap) {
        if (elem != sum - elem && hashMap.has(sum - elem) || (elem === sum - elem && freq > 1)) {
            numberPairs.push([sum - elem, elem])
            hashMap.delete(elem)
        }
    }
    return numberPairs
}

console.log(twoSumAllNumberPairs([1, 2, 3, 4, 5, 6], 7))
console.log(twoSumAllNumberPairs([3, 3, 3, 4, 4], 6))
console.log(twoSumAllNumberPairs([3, 4, 4], 6))
