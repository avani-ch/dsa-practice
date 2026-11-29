const leastFrequent = (arr) => {
    let hashMap = new Map()
    let leastFrequent = null
    let leastFrequentFrequency = Infinity
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    for (let i = 0; i < arr.length; i++) {
        if (hashMap.get(arr[i]) < leastFrequentFrequency) {
            leastFrequentFrequency = hashMap.get(arr[i])
            leastFrequent = arr[i]
        }
    }
    return leastFrequent
}

console.log(leastFrequent([1, 6, 3, 2, 1, 9, 4, 3, 1]))