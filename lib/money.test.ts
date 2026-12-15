import { describe, it, expect } from "vitest";
import { centsToInput, formatCurrency, toCents } from "./money";

describe("toCents", () => {
  it("converts a single decimal string to cents and replaces the comma to a dot", () => {
    expect(toCents("12,5")).toBe(1250);
  });
  it("converts a whole number to cents", () => {
    expect(toCents("12")).toBe(1200);
  });
  it("takes out the spaces of the number", () => {
    expect(toCents(" 7.05 ")).toBe(705);
  });
  it("The decimals keep fidelity", () => {
    expect(toCents("19.99")).toBe(1999);
  });
  it("returns null to more than 2 decimals", () => {
    expect(toCents("4.679")).toBe(null);
  });
  it("returns null to invalid amounts", () => {
    expect(toCents("abc")).toBe(null);
    expect(toCents("")).toBe(null);
    expect(toCents("-5")).toBe(null);
    expect(toCents("12.5.3")).toBe(null);
  });
});

describe("formatCurrency", () => {
  it("converts cents in the corresponding string", () => {
    expect(formatCurrency(1250)).toBe("€12.50");
  });
  it("converts 0 cents in the corresponding string", () => {
    expect(formatCurrency(0)).toBe("€0.00");
  });
  it("keeps the amount accurate when there is more than 4 numbers", () => {
    expect(formatCurrency(123456)).toBe("€1,234.56");
  });
});

describe("centsToInput", () => {
  it("converts cents to the corresponding string without the currency", () => {
    expect(centsToInput(1250)).toBe("12.50");
  });
  it("converts 5 cents to the corresponding string without the currency", () => {
    expect(centsToInput(5)).toBe("0.05");
  });
});
