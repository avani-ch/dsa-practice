const findDuplicates = (arr) => {
    let hashMap = new Map()
    let duplicates = []
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    for (let [elem, freq] of hashMap) {
        if (freq > 1) duplicates.push(elem)
    }

    return duplicates
}

console.log(findDuplicates([1, 4, 2, 5, 2, 1]))