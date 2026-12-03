import input from "./input.txt" with { type: "text" };

const order = ["r", "o", "y", "g", "b", "v"];

const program = input.trim().split("")

const getDistance = (current: string, target: string) => {
    const currentIndex = order.indexOf(current);
    const targetIndex = order.indexOf(target);

    const distance = ((targetIndex - currentIndex + order.length) % order.length) || order.length;
    return distance;
}

const part1 = program.reduce((acc, target) => {
    acc.distance += getDistance(acc.current, target);
    acc.current = target;
    return acc;
}, {current: order[0], distance: 0});

console.log(part1.distance);

const counts = program.reduce((acc, curr) => {
    acc.set(curr, (acc.get(curr) || 0) + 1)
    return acc
}, new Map<string, number>());

const part2 = [order[0], ...order.slice(1).reverse()].reduce((acc, target) => {
    const count = counts.get(target)
    if (!count) return acc

    acc.distance += getDistance(acc.current, target) + (count - 1) * order.length;
    acc.current = target;
    return acc
}, {current: order[0], distance: 0});

console.log(part2.distance)
