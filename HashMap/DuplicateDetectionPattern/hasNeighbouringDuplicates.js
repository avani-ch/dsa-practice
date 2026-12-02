const hasNeighbouringDuplicates = (arr) => {
    let hashMap = {}
    for (let i = 0; i < arr.length; i++) {
        if (hashMap[arr[i]] - i === -1) return true
        hashMap[arr[i]] = i

    }
    return false
}

console.log(hasNeighbouringDuplicates([1, 2, 3, 5, 3, 4]))