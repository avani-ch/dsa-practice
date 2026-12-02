const intersectionOfTwoArrays = (arr1, arr2) => {
    let hashMap = new Map()
    let intersectionElements = []
    for (let i = 0; i < arr1.length; i++) {
        hashMap.set(arr1[i], (hashMap.get(arr1[i]) || 0) + 1)
    }

    for (let i = 0; i < arr2.length; i++) {
        if (hashMap.has(arr2[i])) {
            intersectionElements.push(arr2[i])
            hashMap.delete(arr2[i])
        }
    }

    return intersectionElements
}

console.log(intersectionOfTwoArrays([1, 2, 3, 1], [1, 4, 5, 2, 1]))