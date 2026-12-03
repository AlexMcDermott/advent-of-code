import input from "./input.txt" with { type: "text" };

const order = ["r", "o", "y", "g", "b", "v"];

const part1 = input.trim().split("").reduce((acc, curr) => {
    const targetIndex = order.indexOf(curr);

    const travelled = ((targetIndex - acc.currentIndex + order.length) % order.length) || order.length;

    acc.distance += travelled;
    acc.currentIndex = targetIndex;

    return acc;
}, {currentIndex: 0, distance: 0});

console.log(part1.distance);
