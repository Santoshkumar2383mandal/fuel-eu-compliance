import { TARGET_INTENSITY, MJ_PER_TON } from "./constants";

/**
 * Compute Compliance Balance (CB) in gCO2e.
 */
export function computeComplianceBalance(ghgIntensity: number, fuelConsumptionT: number): number {
  const energyMJ = fuelConsumptionT * MJ_PER_TON;
  return (TARGET_INTENSITY - ghgIntensity) * energyMJ;
}
