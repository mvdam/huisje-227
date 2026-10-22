import reservations from "../../website-content/reservations.json";

export type ReservationPeriod = {
  start: string;
  end: string;
};

export type ReservationSeason = {
  seasonStart: string;
  seasonEnd: string;
  reservedPeriods: ReservationPeriod[];
};

export const RESERVATIONS_BY_YEAR: Record<string, ReservationSeason> = reservations.years;
export const RESERVATION_YEARS = Object.keys(RESERVATIONS_BY_YEAR).sort();

export function getDefaultReservationYear(
  arrival = "",
  years = RESERVATION_YEARS,
): string {
  const arrivalYear = arrival.slice(0, 4);
  if (years.includes(arrivalYear)) return arrivalYear;
  const currentYear = String(new Date().getFullYear());
  return years.find((year) => year >= currentYear)
    ?? years.at(-1) ?? "";
}

export type AvailabilityStatus =
  | "available"
  | "booked"
  | "invalid"
  | "unknown";

export function parseLocalDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function getAvailabilityStatus(
  start: string,
  end: string,
): AvailabilityStatus {
  if (!start || !end) return "unknown";

  const selectedStart = parseLocalDate(start);
  const selectedEnd = parseLocalDate(end);
  if (
    !isValidDate(start) || !isValidDate(end) || selectedEnd <= selectedStart
  ) return "invalid";

  const season = RESERVATIONS_BY_YEAR[start.slice(0, 4)];
  if (!season) return "unknown";

  const seasonStart = parseLocalDate(season.seasonStart);
  const seasonEnd = parseLocalDate(season.seasonEnd);
  if (selectedStart < seasonStart || selectedEnd > seasonEnd) return "unknown";

  const conflict = season.reservedPeriods.some((period) => {
    const periodStart = parseLocalDate(period.start);
    const periodEnd = parseLocalDate(period.end);
    return selectedStart < periodEnd && selectedEnd > periodStart;
  });

  return conflict ? "booked" : "available";
}

export function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = parseLocalDate(value);
  return date.getFullYear() === Number(value.slice(0, 4))
    && date.getMonth() + 1 === Number(value.slice(5, 7))
    && date.getDate() === Number(value.slice(8, 10));
}

export function getReservationWeeks(season: ReservationSeason): { start: Date; end: Date }[] {
  const weeks: { start: Date; end: Date }[] = [];
  let current = parseLocalDate(season.seasonStart);
  while (current.getDay() !== 6) current.setDate(current.getDate() + 1);
  const endDate = parseLocalDate(season.seasonEnd);
  while (current < endDate) {
    let weekEnd = new Date(current);
    weekEnd.setDate(weekEnd.getDate() + 7);
    if (weekEnd > endDate) weekEnd = new Date(endDate);
    weeks.push({ start: new Date(current), end: weekEnd });
    current = weekEnd;
  }
  return weeks;
}

export function toDateInputValue(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

/** Earliest future arrival in a published, unreserved calendar period. */
export function getFirstAvailablePeriod(now = new Date()): ReservationPeriod | undefined {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  for (const year of RESERVATION_YEARS) {
    for (const week of getReservationWeeks(RESERVATIONS_BY_YEAR[year])) {
      if (week.start < today) continue;
      const start = toDateInputValue(week.start);
      const end = toDateInputValue(week.end);
      if (getAvailabilityStatus(start, end) === "available") return { start, end };
    }
  }
  return undefined;
}
