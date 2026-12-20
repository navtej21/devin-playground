import { expect, test } from "bun:test";
import { add, division, multiply } from "./math";

test("add", () => {
  expect(add(2, 3)).toBe(5);
});

test("multiply", () => {
  expect(multiply(2, 3)).toBe(6);
});

test("division", () => {
  expect(division(6, 3)).toBe(2);
  expect(() => division(1, 0)).toThrow("Division by zero");
});
