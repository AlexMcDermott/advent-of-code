type Point = {x: number, y: number};

const countSquares = (map: Array<Array<string>>, topLeft: Point, offset: number): number => {
    if (offset < 1) return 0;

    const topRight: Point = {x: topLeft.x + offset, y: topLeft.y};
    const bottomRight: Point = {x: topLeft.x + offset, y: topLeft.y + offset};
    const bottomLeft: Point = {x: topLeft.x, y: topLeft.y + offset}

    const isSquare = [
        map[topRight.y][topRight.x], 
        map[bottomRight.y][bottomRight.x], 
        map[bottomLeft.y][bottomLeft.x]
    ].every((value) => value === "#")

    return Number(isSquare) + countSquares(map, topLeft, offset - 1);
}

export const part1 = (input: string): number => {
    const result = input.trim().split("\n").map((row) => row.split("")).map((row, y, map) => {
        return row.map((value, x) => {
            if (value !== "#") return 0;
            return countSquares(map, {x, y}, map.length - 1 - Math.max(x, y));
        });
    }).flat().reduce((acc, curr) => acc + curr, 0);

    return result
};

if (import.meta.main) {
  const input = await Deno.readTextFile(new URL("./input.txt", import.meta.url));
  console.log(part1(input));
}
