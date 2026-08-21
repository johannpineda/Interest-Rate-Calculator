const { calculateInterest } = require("../script.js");

describe("calculateInterest", function () {
  it("calculates simple interest correctly", function () {
    expect(calculateInterest(1000, 5, 2)).toBe(100);
  });

  it("converts string inputs to numbers before calculation", function () {
    expect(calculateInterest("2000", "4.5", "3")).toBe(270);
  });
});
