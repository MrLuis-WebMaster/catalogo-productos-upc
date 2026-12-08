const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const DAY_FIRST = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/;
const YEAR_FIRST = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

type Clock = { day: number; month: number; year: number; hour?: number; minute?: number };

function clockFrom(value: string): Clock | null {
  const dayFirst = DAY_FIRST.exec(value);
  if (dayFirst) {
    return parts(Number(dayFirst[1]), Number(dayFirst[2]), Number(dayFirst[3]), dayFirst[4], dayFirst[5]);
  }
  const yearFirst = YEAR_FIRST.exec(value);
  if (yearFirst) {
    return parts(Number(yearFirst[3]), Number(yearFirst[2]), Number(yearFirst[1]), yearFirst[4], yearFirst[5]);
  }
  return null;
}

function parts(day: number, month: number, year: number, hour: string | undefined, minute: string | undefined): Clock | null {
  const clock: Clock = { day, month, year };
  if (hour !== undefined) {
    clock.hour = Number(hour);
    clock.minute = Number(minute);
  }
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (clock.hour !== undefined && (clock.hour > 23 || (clock.minute ?? 0) > 59)) return null;
  return clock;
}

export function formatCatalogDate(value: string): string {
  const text = value.trim();
  if (!text) return "—";
  const clock = clockFrom(text);
  if (!clock) return text;
  const day = String(clock.day).padStart(2, "0");
  const written = `${day} ${MONTHS[clock.month - 1]} ${clock.year}`;
  if (clock.hour === undefined) return written;
  const hour = String(clock.hour).padStart(2, "0");
  const minute = String(clock.minute ?? 0).padStart(2, "0");
  return `${written}, ${hour}:${minute}`;
}
