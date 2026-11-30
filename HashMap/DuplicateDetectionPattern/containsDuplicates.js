const containsDuplicates = (arr) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
        if (hashMap.get(arr[i]) > 1) return true
    }

    return false

}

console.log(containsDuplicates([1, 4, 2, 5, 2, 1]))