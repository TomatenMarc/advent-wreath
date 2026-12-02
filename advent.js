const berlinDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function adventCandleCount(now = new Date()) {
  const parts = Object.fromEntries(
    berlinDateFormatter.formatToParts(now).map(({ type, value }) => [type, value]),
  );

  const year = Number(parts.year);
  const today = Date.UTC(year, Number(parts.month) - 1, Number(parts.day));

  const dayMs = 86400000;
  const christmas = Date.UTC(year, 11, 25);
  const endOfChristmas = Date.UTC(year, 11, 27);

  const christmasWeekday = new Date(christmas).getUTCDay();
  const fourthAdvent = christmas - (christmasWeekday || 7) * dayMs;
  const firstAdvent = fourthAdvent - 21 * dayMs;

  if (today < firstAdvent || today >= endOfChristmas) {
    return 0;
  }

  return Math.min(4, Math.floor((today - firstAdvent) / (7 * dayMs)) + 1);
}