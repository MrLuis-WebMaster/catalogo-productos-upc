const DAY_FIRST = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/;
const YEAR_FIRST = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

type Clock = { day: number; month: number; year: number; hour?: number; minute?: number };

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

function clockFrom(value: string): Clock | null {
  const dayFirst = DAY_FIRST.exec(value.trim());
  if (dayFirst) {
    return parts(Number(dayFirst[1]), Number(dayFirst[2]), Number(dayFirst[3]), dayFirst[4], dayFirst[5]);
  }
  const yearFirst = YEAR_FIRST.exec(value.trim());
  if (yearFirst) {
    return parts(Number(yearFirst[3]), Number(yearFirst[2]), Number(yearFirst[1]), yearFirst[4], yearFirst[5]);
  }
  return null;
}

export function catalogDateRank(value: string): number | null {
  const clock = clockFrom(value);
  if (!clock) return null;
  return clock.year * 100_000_000 + clock.month * 1_000_000 + clock.day * 10_000 + (clock.hour ?? 0) * 100 + (clock.minute ?? 0);
}
