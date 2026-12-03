const order = ["r", "o", "y", "g", "b", "v"];

const getDistance = (current: string, target: string): number => {
    const currentIndex = order.indexOf(current);
    const targetIndex = order.indexOf(target);

    const distance = ((targetIndex - currentIndex + order.length) % order.length) || order.length;
    return distance;
}

export const part1 = (input: string): number => {
    const program = input.trim().split("")

    const result = program.reduce((acc, target) => {
        acc.distance += getDistance(acc.current, target);
        acc.current = target;
        return acc;
    }, {current: order[0], distance: 0});

    return result.distance
};

export const part2 = (input: string): number => {
    const program = input.trim().split("")

    const counts = program.reduce((acc, curr) => {
        acc.set(curr, (acc.get(curr) || 0) + 1)
        return acc
    }, new Map<string, number>());

    const result = [order[0], ...order.slice(1).reverse()].reduce((acc, target) => {
        const count = counts.get(target)
        if (!count) return acc

        acc.distance += getDistance(acc.current, target) + (count - 1) * order.length;
        acc.current = target;
        return acc
    }, {current: order[0], distance: 0});

    return result.distance
};

if (import.meta.main) {
  const input = await Deno.readTextFile(new URL("./input.txt", import.meta.url));
  console.log(part1(input));
  console.log(part2(input));
}
