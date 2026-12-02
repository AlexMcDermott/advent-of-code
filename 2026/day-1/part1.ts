import input from "./input.txt" with { type: "text" };

const counts = input.split("\n").reduce((acc, curr) => {
    acc.set(curr, (acc.get(curr) || 0) + 1)
    return acc
}, new Map<string, number>())

const sorted = [...counts].sort((a, b) => b[1] - a[1])

const part1 = sorted.slice(0, 3).map(([id, _count]) => id).reduce((acc, curr) => acc * Number(curr), 1)

console.log(part1);
