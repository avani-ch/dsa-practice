const intersectionOfThreeArrays = (arr1, arr2, arr3) => {
    let hashMap = new Map()
    let intersectionElements = []
    for (let i = 0; i < arr1.length; i++) {
        hashMap.set(arr1[i], 1)

    }
    for (let i = 0; i < arr2.length; i++) {
        if (hashMap.has(arr2[i])) {
            hashMap.set(arr2[i], 2)
        }
    }

    for (let i = 0; i < arr3.length; i++) {
        if (hashMap.get(arr3[i]) === 2) {
            intersectionElements.push(arr3[i])
            hashMap.set(arr3[i], 3)
        }
    }

    return intersectionElements
}

console.log(intersectionOfThreeArrays([1, 2, 3], [2, 3, 4], [3, 4, 5]))