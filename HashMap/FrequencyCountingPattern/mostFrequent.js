const mostFrequent = (arr) => {
    let hashMap = new Map()
    let mostFrequentFrequency = 0
    let mostFrequent = null
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
        if (hashMap.get(arr[i]) > mostFrequentFrequency) {  
            mostFrequentFrequency = hashMap.get(arr[i])
            mostFrequent = arr[i]
        }
    }
    return mostFrequent
}

console.log(mostFrequent([1, 6, 3, 2, 1, 9, 4, 3, 1]))