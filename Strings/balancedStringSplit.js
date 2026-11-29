const balanceStringSplit = (str) => {
    let rCount = 0
    let lCount = 0
    let totalSubstrings = 0
    for (let i = 0; i < str.length; i++) {
        if (str[i] === "R") rCount++
        else lCount++
        if (lCount === rCount) {
            totalSubstrings++
            lCount = 0
            rCount = 0
        }
    }
    return totalSubstrings
}

console.log(balanceStringSplit("RRLLRLRRLRLL"))
