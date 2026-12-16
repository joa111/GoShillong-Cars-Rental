import { copy } from "@/lib/copy";

/**
 * Format a car's daily rate in INR, falling back to copy.fleet.ratePlaceholder when 0.
 * Never outputs "₹0".
 */
export function formatDailyRate(dailyRate: number): string {
  if (dailyRate <= 0) {
    return copy.fleet.ratePlaceholder;
  }
  return `₹${dailyRate.toLocaleString("en-IN")} / day`;
}
