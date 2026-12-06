import { describe, expect, it } from "vitest";
import { describeWeather, parseCoordinates, parseForecast } from "@/lib/weather";

describe("describeWeather", () => {
  it("maps clear sky codes by day and night", () => {
    expect(describeWeather(0, true)).toEqual({ label: "Clear", kind: "sun" });
    expect(describeWeather(0, false)).toEqual({ label: "Clear", kind: "moon" });
  });

  it("groups rain, snow, fog and storms", () => {
    expect(describeWeather(63, true).kind).toBe("rain");
    expect(describeWeather(73, true).kind).toBe("snow");
    expect(describeWeather(45, true).kind).toBe("fog");
    expect(describeWeather(95, true).kind).toBe("storm");
  });

  it("falls back to cloud for unknown codes", () => {
    expect(describeWeather(999, true).kind).toBe("cloud");
  });
});

describe("parseCoordinates", () => {
  it("accepts valid latitude and longitude and rounds to two decimals", () => {
    expect(parseCoordinates("12.97161", "77.59461")).toEqual({ latitude: 12.97, longitude: 77.59 });
  });

  it("rejects missing, non-numeric and out-of-range values", () => {
    expect(parseCoordinates(null, "77")).toBeNull();
    expect(parseCoordinates("abc", "77")).toBeNull();
    expect(parseCoordinates("91", "77")).toBeNull();
    expect(parseCoordinates("12", "181")).toBeNull();
  });
});

describe("parseForecast", () => {
  const payload = {
    current: { temperature_2m: 24.6, weather_code: 3, is_day: 1 },
    daily: { temperature_2m_max: [29.4], temperature_2m_min: [19.2] },
  };

  it("extracts rounded temperatures and a description", () => {
    expect(parseForecast(payload)).toEqual({ temperature: 25, high: 29, low: 19, label: "Cloudy", kind: "cloud" });
  });

  it("returns null for malformed payloads", () => {
    expect(parseForecast({})).toBeNull();
    expect(parseForecast(null)).toBeNull();
  });
});
