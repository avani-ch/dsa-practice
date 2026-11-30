const findFirstDuplicate = (arr) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
        if (hashMap.get(arr[i]) > 1) return arr[i]
    }
    return "No duplicate found"
}

console.log(findFirstDuplicate([1, 4, 2, 5, 2, 1]))