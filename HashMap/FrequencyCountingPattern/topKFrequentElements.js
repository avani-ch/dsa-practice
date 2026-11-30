const topKFrequentElements = (arr, k) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    let sortedArr = [...hashMap].sort((a, b) => b[1] - a[1])
    return sortedArr.slice(0, k).map((elem) => elem[0])
}

console.log(topKFrequentElements([1, 2, 1, 3, 2, 4], 2))