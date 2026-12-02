// return number pairs
const twoSumFirstNumberPair = (arr, sum) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (hashMap.has(sum - arr[i])) return [arr[i], sum - arr[i]]
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }
    return "No pair found"
}

console.log(twoSumFirstNumberPair([1, 2, 3, 4, 5, 6], 7))
console.log(twoSumFirstNumberPair([3, 4, 5], 6))