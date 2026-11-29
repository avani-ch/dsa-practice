const missingNumber = (arr) => {
    let n = arr.length + 1
    const totalSum = n * (n + 1) / 2
    let partialSum = 0
    for (let i = 0; i < n-1; i++) {
        partialSum = partialSum + arr[i]
    }
    return totalSum - partialSum
}

console.log(missingNumber([1,2,3,5,6]))