const twoSumIndex = (arr, sum) => {
    let hashMap = new Map()
    for (let i = 0; i < arr.length; i++) {
        if (hashMap.has(sum - arr[i])) {
            return [i, hashMap.get(sum - arr[i])]
        }
                hashMap.set(arr[i], i)

    }
}

console.log(twoSumIndex([1, 2, 3, 4, 5, 6], 7))
console.log(twoSumIndex([3, 3, 3, 4, 4], 6))
console.log(twoSumIndex([3, 4, 4], 6))
