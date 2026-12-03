import { expect } from "chai";
import eq from "../src/eq.js";

describe("eq", () => {
  it("returns true for identical category strings", () => {
    expect(eq("Fruit", "Fruit")).to.be.true;
  });

  it("returns false for different producer names", () => {
    expect(eq("Butterz", "Butters")).to.be.false;
  });

  it("returns true when comparing NaN with NaN (SameValueZero)", () => {
    expect(eq(NaN, NaN)).to.be.true;
  });

  it("returns false when comparing primitive string with String object", () => {
    expect(eq("Fruit", Object("Fruit"))).to.be.false;
  });

  it("returns true when comparing same object reference", () => {
    const product = { name: "Banana", price: 3 };
    expect(eq(product, product)).to.be.true;
  });
});
