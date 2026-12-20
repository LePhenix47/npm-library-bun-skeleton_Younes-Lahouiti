import { describe, expect, test } from "bun:test";

import { greet } from "./index";

describe("greet", () => {
  test("joins the greeting and the name", () => {
    expect(greet("hello", "Younes")).toBe("hello, Younes");
  });
});
