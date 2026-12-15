import { describe, it, expect } from "vitest";
import { topCategory } from "./stats";

describe("topCategory", () => {
  it("returns the only category", () => {
    const result = topCategory([
      { amount_cents: 1250, categories: { name: "pizzaa" } },
    ]);
    expect(result).toBe("pizzaa");
  });
  it("returns category with more money spent, not by number of expenses", () => {
    const result = topCategory([
      { amount_cents: 500, categories: { name: "food" } },
      { amount_cents: 200, categories: { name: "food" } },
      { amount_cents: 150, categories: { name: "food" } },
      { amount_cents: 2000, categories: { name: "rent" } },
    ]);
    expect(result).toBe("rent");
  });
  it("returns category with more money spent ", () => {
    const result = topCategory([
      { amount_cents: 800, categories: { name: "food" } },
      { amount_cents: 1300, categories: { name: "food" } },
      { amount_cents: 2000, categories: { name: "rent" } },
    ]);
    expect(result).toBe("food");
  });
  it("returns a dash when there are no expenses", () => {
    const result = topCategory([]);
    expect(result).toBe("—");
  });
  it("breaks ties alphabetically ", () => {
    const result = topCategory([
      { amount_cents: 50, categories: { name: "rent" } },
      { amount_cents: 50, categories: { name: "food" } },
    ]);
    expect(result).toBe("food");
  });
  it("breaks ties alphabetically regardless of order", () => {
    const result = topCategory([
      { amount_cents: 50, categories: { name: "food" } },
      { amount_cents: 50, categories: { name: "rent" } },
    ]);
    expect(result).toBe("food");
  });
});
