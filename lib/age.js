// Dates are handled as UTC midnights built from "YYYY-MM-DD" strings, so
// results never shift with the visitor's time zone or daylight saving.
const DAY_MS = 86400000;

export function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!match) return null;
  const date = new Date(`${value}T00:00:00Z`);
  // Rejects impossible dates such as 2023-02-30.
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

export function todayString(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Adds months, using the last day of shorter months (31 Jan + 1 month = 28/29 Feb).
function addMonths(date, count) {
  const first = new Date(date);
  first.setUTCDate(1);
  first.setUTCMonth(first.getUTCMonth() + count);
  const lastDay = new Date(first);
  lastDay.setUTCMonth(lastDay.getUTCMonth() + 1, 0);
  first.setUTCDate(Math.min(date.getUTCDate(), lastDay.getUTCDate()));
  return first;
}

const SIGNS = [
  [120, 'Capricorn'], [219, 'Aquarius'], [321, 'Pisces'], [420, 'Aries'],
  [521, 'Taurus'], [621, 'Gemini'], [723, 'Cancer'], [823, 'Leo'],
  [923, 'Virgo'], [1023, 'Libra'], [1122, 'Scorpio'], [1222, 'Sagittarius'],
];

export function zodiacSign(date) {
  const key = (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
  const sign = SIGNS.find(([before]) => key < before);
  return sign ? sign[1] : 'Capricorn';
}

export function calculateAge(birth, target) {
  if (birth > target) return null;

  let totalMonths =
    (target.getUTCFullYear() - birth.getUTCFullYear()) * 12 + target.getUTCMonth() - birth.getUTCMonth();
  if (addMonths(birth, totalMonths) > target) totalMonths -= 1;

  const years = Math.floor(totalMonths / 12);
  const totalDays = Math.round((target - birth) / DAY_MS);
  const nextBirthday = addMonths(birth, (years + 1) * 12);
  const milestoneDays = (Math.floor(totalDays / 1000) + 1) * 1000;

  return {
    years,
    months: totalMonths % 12,
    days: Math.round((target - addMonths(birth, totalMonths)) / DAY_MS),
    totalMonths,
    totalWeeks: Math.floor(totalDays / 7),
    totalDays,
    totalHours: totalDays * 24,
    isBirthday: years > 0 && totalMonths % 12 === 0 && +addMonths(birth, totalMonths) === +target,
    nextBirthday,
    daysToBirthday: Math.round((nextBirthday - target) / DAY_MS),
    turning: years + 1,
    milestoneDays,
    milestoneDate: new Date(birth.getTime() + milestoneDays * DAY_MS),
    zodiac: zodiacSign(birth),
  };
}
