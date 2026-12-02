const hasNearbyDuplicates = (arr, k) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (i - hashMap.get(arr[i]) === k) return true
        hashMap.set(arr[i], i)
    }
    return false
}

console.log(hasNearbyDuplicates([1, 2, 3, 3, 4], 2))