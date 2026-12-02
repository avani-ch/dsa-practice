const findUniqueElements = (arr) => {
    let hashMap = new Map()
    let uniqueElements = []
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)

    }

    for (let [elem, freq] of hashMap) {
        if (freq === 1) uniqueElements.push(elem)
    }
    return uniqueElements
}

console.log(findUniqueElements([1, 2, 3, 1, 3, 1, 5, 7, 2]))