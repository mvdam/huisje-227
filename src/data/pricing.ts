import pricing from "../../website-content/pricing.json";
import { isValidDate } from "./reservations";

export const FINAL_CLEANING_FEE = pricing.finalCleaningFee;
export const WEEKLY_RATE = pricing.weeklyRate;
export const OFF_PEAK_WEEKLY_RATE = WEEKLY_RATE * pricing.offPeakMultiplier;
// Merge touching/overlapping holiday ranges so a night is never counted twice.
const HOLIDAY_RANGES = Object.values(pricing.schoolHolidays).flat()
  .map((period) => ({ start: Date.parse(period.start), end: Date.parse(period.end) }))
  .sort((a, b) => a.start - b.start)
  .reduce<{ start: number; end: number }[]>((ranges, period) => {
    const last = ranges.at(-1);
    if (last && period.start <= last.end) last.end = Math.max(last.end, period.end);
    else ranges.push({ ...period });
    return ranges;
  }, []);

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: pricing.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getStayPrice(start: string, end: string, finalCleaning = false): {
  nights: number;
  total: number;
} | null {
  if (!isValidDate(start) || !isValidDate(end)) return null;
  // Count calendar nights in UTC so daylight-saving changes cannot alter the price.
  const nights = (Date.parse(end) - Date.parse(start)) / 86_400_000;
  if (nights <= 0) return null;
  const arrival = Date.parse(start);
  const departure = Date.parse(end);
  // Outside the verified calendar, do not guess which nights are discounted.
  if (start < pricing.holidayCalendar.validFrom || end > pricing.holidayCalendar.validUntil) return null;
  const holidayNights = HOLIDAY_RANGES.reduce((sum, period) => sum + Math.max(0,
    Math.min(departure, period.end) - Math.max(arrival, period.start),
  ) / 86_400_000, 0);
  const total = (holidayNights * WEEKLY_RATE
    + (nights - holidayNights) * OFF_PEAK_WEEKLY_RATE) / 7;
  return { nights, total: Math.round(total * 100) / 100 + (finalCleaning ? FINAL_CLEANING_FEE : 0) };
}
