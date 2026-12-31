import { expect, test } from "vitest";
import { greet } from "../src/greet.js";

test("greets someone by name", () => {
  expect(greet("Ada")).toBe("Hello, Ada!");
});

test("greets a stranger when the name is blank", () => {
    expect(greet("")).toBe("Hello, stranger!");
});