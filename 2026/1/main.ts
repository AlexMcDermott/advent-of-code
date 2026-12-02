import input from "./input.txt" with { type: "text" };

const counts = input.trim().split("\n").reduce((acc, curr) => {
    acc.set(curr, (acc.get(curr) || 0) + 1)
    return acc
}, new Map<string, number>())

const sorted = [...counts].sort((a, b) => b[1] - a[1])

const idProduct = (arr: Array<[string, number]>) => arr.map(([id, _count]) => id).reduce((acc, curr) => acc * Number(curr), 1)

const part1 = idProduct(sorted.slice(0, 3))

console.log(part1);

const part2 = idProduct(sorted.slice(-3))

console.log(part2);
