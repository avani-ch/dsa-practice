const areArraysSame = (arr1, arr2) => {
    let hashMap = new Map()

    if (arr1.length !== arr2.length) return "Not same"

    for (let i = 0; i < arr1.length; i++) {
        hashMap.set(arr1[i], (hashMap.get(arr1[i]) || 0) + 1)
        hashMap.set(arr2[i], (hashMap.get(arr2[i]) || 0) - 1)
    }

    for (let [, freq] of hashMap) {
        if (freq !== 0) return "Not same"

    }
    return "Same"

}

console.log(areArraysSame([1, 2, 3, 5], [1, 2, 3, 4]))