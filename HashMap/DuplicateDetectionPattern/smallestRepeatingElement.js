const smallestRepeatingElement = (arr) => {
    let hashMap = new Map()
    let smallest = Infinity
    for (let i = 0; i < arr.length; i++) {
        hashMap.set(arr[i], (hashMap.get(arr[i]) || 0) + 1)
    }

    for (let [elem, freq] of hashMap) {
        if (freq > 1 && elem < smallest) {
            smallest = elem
        }
    }
    return smallest
}

console.log(smallestRepeatingElement([1, 4, 4, 2, 5, 2, 3, 2]))