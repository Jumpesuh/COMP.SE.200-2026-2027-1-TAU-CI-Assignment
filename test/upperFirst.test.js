import { expect } from "chai";
import upperFirst from "../src/upperFirst.js";

describe("upperFirst - Phase 1 planned tests", () => {
  it("Test 1: converts first letter of a lowercase string to uppercase", () => {
    expect(upperFirst("blueberries, water, sugar")).to.equal(
      "Blueberries, water, sugar",
    );
  });

  it("Test 2: leaves already capitalized string unchanged", () => {
    expect(upperFirst("Banana")).to.equal("Banana");
  });

  it("Test 3: preserves uppercase letters in an all-uppercase string", () => {
    expect(upperFirst("FRUIT")).to.equal("FRUIT");
  });

  it("Test 4: returns empty string when given an empty string", () => {
    expect(upperFirst("")).to.equal("");
  });

  it("Test 5: leaves string starting with a number unchanged", () => {
    expect(upperFirst("100% organic pears")).to.equal("100% organic pears");
  });

  it("Test 6: handles undefined input gracefully by returning empty string", () => {
    expect(upperFirst(undefined)).to.equal("");
  });
});
