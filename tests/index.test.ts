import { describe, expect, test } from "bun:test";

import { greet } from "../src/index";

describe("greet", () => {
  test("joins the greeting and the name", () => {
    expect(greet("hello", "Younes")).toBe("hello, Younes");
  });
});
