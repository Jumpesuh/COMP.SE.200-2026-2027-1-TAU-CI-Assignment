/*
 * This file was AI-generated using Microsoft Copilot (GPT-5 Chat).
 */

import { expect } from "chai";
import defaultTo from "../src/defaultTo.js";

describe("AI-Assisted Unit Tests - defaultTo", () => {
  it("should keep original value when valid value exists", () => {
    const result = defaultTo("Fruit", "uncategorized");
    expect(result).to.equal("Fruit");
  });

  it("should return default value when input is undefined", () => {
    const result = defaultTo(undefined, "uncategorized");
    expect(result).to.equal("uncategorized");
  });

  it("should return default value when input is null", () => {
    const result = defaultTo(null, "No contents specified");
    expect(result).to.equal("No contents specified");
  });

  it("should return default value for NaN input", () => {
    const result = defaultTo(NaN, 0);
    expect(result).to.equal(0);
  });
});
