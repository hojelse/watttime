// Offset from UTC in minutes, e.g. 60 for UTC+1. Defaults to the user's timezone
export function utcOffsetMinutes(date: Date, timeZone?: string) {
  const offset = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "longOffset" })
    .formatToParts(date)
    .find(part => part.type === "timeZoneName")?.value ?? "";
  const match = offset.match(/([+-])(\d{2}):(\d{2})/);
  if (!match) return 0;
  const [, sign, hours, minutes] = match;
  return (sign === "-" ? -1 : 1) * (Number(hours) * 60 + Number(minutes));
}

// Hour of the day (0-23) in the given timezone
export function hourInTimeZone(date: Date, timeZone: string) {
  return Number(
    new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" })
      .format(date)
  );
}

// Parses a timestamp without offset, e.g. "2027-04-01T00:00:00", as local time in the given timezone
export function parseTimeInTimeZone(timestamp: string, timeZone: string) {
  const asUtc = parseUtcTime(timestamp);
  return new Date(asUtc.getTime() - utcOffsetMinutes(asUtc, timeZone) * 60 * 1000);
}

// Parses a timestamp without offset, e.g. "2026-12-15T22:45:00", as UTC
export function parseUtcTime(timestamp: string) {
  return new Date(`${timestamp}Z`);
}
