import { expect } from "chai";
import defaultTo from "../src/defaultTo.js";

describe("defaultTo - Phase 1 planned tests", () => {
  it("Test 1: keeps valid input string when provided", () => {
    expect(defaultTo("Fruit", "uncategorized")).to.equal("Fruit");
  });

  it("Test 2: returns default value when input is undefined", () => {
    expect(defaultTo(undefined, "uncategorized")).to.equal("uncategorized");
  });

  it("Test 3: returns default value when input is null", () => {
    expect(defaultTo(null, "No contents specified")).to.equal(
      "No contents specified",
    );
  });

  it("Test 4: returns default value when input is NaN", () => {
    expect(defaultTo(NaN, 0)).to.equal(0);
  });
});
