import { describe, it, expect } from "vitest";
import { expenseSchema } from "./expense";

const validExpense = {
  amount: "12.50",
  spentOn: "2026-11-28",
  categoryId: crypto.randomUUID(),
  note: "Lunch",
};

describe("expenseSchema", () => {
  // un it por caso
  it("validates a valid expense", () => {
    const result = expenseSchema.safeParse(validExpense);
    expect(result.success).toBe(true);
    expect(result.data?.amount).toBe(1250);
  });
  it("doesn't validate a expense with 0 amount", () => {
    const result = expenseSchema.safeParse({ ...validExpense, amount: "0" });
    expect(result.success).toBe(false);
  });
  it("doesn't validate a expense with more than 2 decimals", () => {
    const result = expenseSchema.safeParse({
      ...validExpense,
      amount: "12.504",
    });
    expect(result.success).toBe(false);
  });
  it("doesn't validate a expense with a future date", () => {
    const result = expenseSchema.safeParse({
      ...validExpense,
      spentOn: "2090-01-01",
    });
    expect(result.success).toBe(false);
  });
  it("doesn't validate a expense with an invalid UUID", () => {
    const result = expenseSchema.safeParse({
      ...validExpense,
      categoryId: "abc",
    });
    expect(result.success).toBe(false);
  });
  it("doesn't validate a expense with more than 200 characters", () => {
    const result = expenseSchema.safeParse({
      ...validExpense,
      note: "a".repeat(201),
    });
    expect(result.success).toBe(false);
  });
});
