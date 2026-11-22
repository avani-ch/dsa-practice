const jewelsAndStonesOne = (jewels, stones) => {
    let count = 0
    for (let i = 0; i < stones.length; i++) {
        for (let j = 0; j < jewels.length; j++) {
            if (stones[i] === jewels[j]) count++
        }
    }
    return count
}

const jewelsAndStonesTwo = (jewels, stones) => {
    let count = 0
    let jewelSet = new Set()

    for (let i = 0; i < jewels.length; i++) {
        jewelSet.add(jewels[i])
    }

    for (let i = 0; i < stones.length; i++) {
        if (jewelSet.has(stones[i])) count++
    }
    return count
}

console.log(jewelsAndStonesOne("aA", "aAAbBB"))
console.log(jewelsAndStonesTwo("aA", "aAAbBB"))