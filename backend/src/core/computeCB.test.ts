import { computeComplianceBalance } from "./computeCB";

test("compute CB for ghgIntensity=91.0, fuelConsumption=5000", () => {
  const result = computeComplianceBalance(91.0, 5000);
  const expected = (89.3368 - 91.0) * 5000 * 41000;
  expect(result).toBeCloseTo(expected);
});
