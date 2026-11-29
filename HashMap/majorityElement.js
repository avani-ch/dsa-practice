const majorityElement = (arr) => {
    let hashMap = new Map()
    let majorityFrequency = Math.ceil(arr.length / 2)
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
        if (hashMap.get(arr[i]) >= majorityFrequency) {
            return arr[i]
        }
    }
    return "No majority element found"
}

console.log(majorityElement([5, 5, 2, 5, 3, 5, 1]))