const twoProductFirstPairNumber = (arr, product) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (hashMap.has(product / arr[i])) return [arr[i], product / arr[i]]
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }
    return "No pair found"

}

console.log(twoProductFirstPairNumber([2, 4, 6, 3, 8], 24))