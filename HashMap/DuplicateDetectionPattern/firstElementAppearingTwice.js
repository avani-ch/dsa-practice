const firstElementAppearingTwice = (arr) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    for (let [elem, freq] of hashMap) {
        if (freq === 2) return elem
    }
    return "No element appears twice"
}

console.log(firstElementAppearingTwice([1, 2, 3, 2, 1]))