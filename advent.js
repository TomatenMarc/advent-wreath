const berlinDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function adventCandleCount(now) {
  const parts = Object.fromEntries(
    berlinDateFormatter.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const year = Number(parts.year);
  const today = Date.UTC(year, Number(parts.month) - 1, Number(parts.day));
  const christmas = Date.UTC(year, 11, 25);
  const christmasWeekday = new Date(christmas).getUTCDay();
  const fourthAdvent = christmas - (christmasWeekday || 7) * 86400000;
  const firstAdvent = fourthAdvent - 21 * 86400000;

  if (today < firstAdvent || today >= christmas) return 0;
  return Math.floor((today - firstAdvent) / (7 * 86400000)) + 1;
}
