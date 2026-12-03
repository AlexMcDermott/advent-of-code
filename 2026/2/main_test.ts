import { assertEquals } from "@std/assert";
import { part1, part2 } from "./main.ts";

Deno.test("part 1, sample 1", () => assertEquals(part1("obbvb"), 16));
Deno.test("part 1, sample 2", () => assertEquals(part1("roygbv"), 11));
Deno.test("part 1, sample 3", () => assertEquals(part1("vbgyor"), 30));
Deno.test("part 1, sample 4", () => assertEquals(part1("vvvvvv"), 35));

Deno.test("part 2, sample 1", () => assertEquals(part2("rybryb"), 32));
Deno.test("part 2, sample 2", () => assertEquals(part2("vrvbvg"), 33));
Deno.test("part 2, sample 3", () => assertEquals(part2("groovyyoyo"), 55));
Deno.test("part 2, sample 4", () => assertEquals(part2("roygbvroygbvroygbv"), 103));
