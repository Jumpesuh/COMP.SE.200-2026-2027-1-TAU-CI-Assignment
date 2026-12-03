/**
 * This file was AI-generated using Microsoft Copilot (GPT-5 Chat).
 */

import { expect } from "chai";
import upperFirst from "../src/upperFirst.js";

describe("AI-Assisted Unit Tests - upperFirst", () => {
  it("should capitalize the first letter of a lowercase string", () => {
    const result = upperFirst("blueberries, water, sugar");
    expect(result).to.equal("Blueberries, water, sugar");
  });

  it("should leave an already capitalized string unchanged", () => {
    const result = upperFirst("Banana");
    expect(result).to.equal("Banana");
  });

  it("should leave an uppercase string unchanged", () => {
    const result = upperFirst("FRUIT");
    expect(result).to.equal("FRUIT");
  });

  it("should return empty string when input is empty", () => {
    const result = upperFirst("");
    expect(result).to.equal("");
  });

  it("should return string unchanged when it starts with a number", () => {
    const result = upperFirst("100% organic pears");
    expect(result).to.equal("100% organic pears");
  });

  it("should return empty string for undefined input", () => {
    const result = upperFirst(undefined);
    expect(result).to.equal("");
  });
});
