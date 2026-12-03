import { expect } from "chai";
import add from "../src/add.js";

describe("add", () => {
  it("adds two positive item prices together", () => {
    expect(add(15, 6)).to.equal(21);
  });

  it("adds decimal prices accurately", () => {
    expect(add(12.2, 3.0)).to.be.closeTo(15.2, 0.001);
  });

  it("handles negative values such as discounts or removals", () => {
    expect(add(35, -17.5)).to.equal(17.5);
  });

  it("returns the same number when adding zero", () => {
    expect(add(20, 0)).to.equal(20);
  });

  it("handles undefined parameters gracefully", () => {
    expect(add(undefined, 5)).to.equal(5);
    expect(add(5, undefined)).to.equal(5);
  });
});
