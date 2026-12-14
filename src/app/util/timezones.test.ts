/// <reference types="vitest/globals" />

import { hourInTimeZone, parseTimeInTimeZone, parseUtcTime, utcOffsetMinutes } from "./timezones";
import { utcOffsetFormat } from "./datetimeformats";

describe("utcOffsetMinutes", () => {
  it("should follow daylight saving time", () => {
    expect(utcOffsetMinutes(new Date("2026-12-14T12:00:00Z"), "Europe/Copenhagen")).toBe(60);
    expect(utcOffsetMinutes(new Date("2026-07-01T12:00:00Z"), "Europe/Copenhagen")).toBe(120);
  });

  it("should handle zero, negative and non-whole hour offsets", () => {
    expect(utcOffsetMinutes(new Date("2026-12-14T12:00:00Z"), "UTC")).toBe(0);
    expect(utcOffsetMinutes(new Date("2026-12-14T12:00:00Z"), "America/New_York")).toBe(-300);
    expect(utcOffsetMinutes(new Date("2026-12-14T12:00:00Z"), "Asia/Kolkata")).toBe(330);
  });
});

describe("utcOffsetFormat", () => {
  it("should format offsets", () => {
    expect(utcOffsetFormat(0)).toBe("UTC");
    expect(utcOffsetFormat(60)).toBe("UTC+1");
    expect(utcOffsetFormat(-300)).toBe("UTC-5");
    expect(utcOffsetFormat(330)).toBe("UTC+5:30");
  });
});

describe("hourInTimeZone", () => {
  it("should follow daylight saving time", () => {
    expect(hourInTimeZone(new Date("2026-12-14T16:00:00Z"), "Europe/Copenhagen")).toBe(17);
    expect(hourInTimeZone(new Date("2026-07-01T15:00:00Z"), "Europe/Copenhagen")).toBe(17);
  });

  it("should wrap around midnight", () => {
    expect(hourInTimeZone(new Date("2026-07-01T22:30:00Z"), "Europe/Copenhagen")).toBe(0);
  });
});

describe("parseTimeInTimeZone", () => {
  it("should follow daylight saving time", () => {
    expect(parseTimeInTimeZone("2027-01-01T00:00:00", "Europe/Copenhagen").toISOString()).toBe("2026-12-31T23:00:00.000Z");
    expect(parseTimeInTimeZone("2027-04-01T00:00:00", "Europe/Copenhagen").toISOString()).toBe("2027-03-31T22:00:00.000Z");
  });
});

describe("parseUtcTime", () => {
  it("should parse timestamps as UTC", () => {
    expect(parseUtcTime("2026-12-15T22:45:00").toISOString()).toBe("2026-12-15T22:45:00.000Z");
  });
});
