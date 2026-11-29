const countFrequency = (arr) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }
    return hashMap
}

console.log(countFrequency([1, 6, 3, 2, 1, 9, 4, 3, 1]))