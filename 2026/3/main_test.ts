import { assertEquals } from "@std/assert";
import { part1 } from "./main.ts";

Deno.test("part 1, sample 1", () => assertEquals(part1(`
#...#
.....
.....
.....
#...#
`), 1));

Deno.test("part 1, sample 2", () => assertEquals(part1(`
.#..#
.....
.....
.#..#
.....
`), 1));

Deno.test("part 1, sample 3", () => assertEquals(part1(`
.....
.....
.##..
.##..
.....
`), 1));

Deno.test("part 1, sample 4", () => assertEquals(part1(`
#.###
.##.#
##.##
.#.#.
.##.#
`), 1));

Deno.test("part 1, sample 5", () => assertEquals(part1(`
#..#
.##.
.##.
#..#
`), 2));

Deno.test("part 1, sample 6", () => assertEquals(part1(`
#...#
.....
..#.#
.....
#.#.#
`), 2));

Deno.test("part 1, sample 7", () => assertEquals(part1(`
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`), 2));

Deno.test("part 1, sample 8", () => assertEquals(part1(`
.##..
.##.#
.....
#.##.
..##.
`), 2));

Deno.test("part 1, sample 9", () => assertEquals(part1(`
#.#.#
.....
#.#.#
.....
#.#.#
`), 5));

Deno.test("part 1, sample 10", () => assertEquals(part1(`
#####
#####
#####
#####
#####
`), 30));
