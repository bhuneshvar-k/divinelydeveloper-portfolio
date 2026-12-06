export type WeatherKind = "sun" | "moon" | "partly" | "cloud" | "rain" | "snow" | "fog" | "storm";

export interface Weather {
  temperature: number;
  high: number;
  low: number;
  label: string;
  kind: WeatherKind;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

const rounded = (value: number): number => Math.round(value * 100) / 100;

/** Validates coordinates from request headers and rounds them so only a coarse location leaves the server. */
export function parseCoordinates(latitude: string | null, longitude: string | null): Coordinates | null {
  if (latitude === null || longitude === null) return null;
  const lat = Number(latitude);
  const lon = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { latitude: rounded(lat), longitude: rounded(lon) };
}

/** WMO weather interpretation codes, as returned by Open-Meteo. */
export function describeWeather(code: number, isDay: boolean): { label: string; kind: WeatherKind } {
  if (code === 0) return { label: "Clear", kind: isDay ? "sun" : "moon" };
  if (code === 1 || code === 2) return { label: "Partly cloudy", kind: "partly" };
  if (code === 3) return { label: "Cloudy", kind: "cloud" };
  if (code === 45 || code === 48) return { label: "Fog", kind: "fog" };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Rain", kind: "rain" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Snow", kind: "snow" };
  if (code >= 95 && code <= 99) return { label: "Thunderstorm", kind: "storm" };
  return { label: "Cloudy", kind: "cloud" };
}

interface OpenMeteoPayload {
  current?: { temperature_2m?: number; weather_code?: number; is_day?: number };
  daily?: { temperature_2m_max?: number[]; temperature_2m_min?: number[] };
}

export function parseForecast(payload: unknown): Weather | null {
  const data = payload as OpenMeteoPayload | null;
  const current = data?.current;
  const high = data?.daily?.temperature_2m_max?.[0];
  const low = data?.daily?.temperature_2m_min?.[0];
  if (
    typeof current?.temperature_2m !== "number" ||
    typeof current.weather_code !== "number" ||
    typeof high !== "number" ||
    typeof low !== "number"
  ) {
    return null;
  }
  const { label, kind } = describeWeather(current.weather_code, current.is_day !== 0);
  return { temperature: Math.round(current.temperature_2m), high: Math.round(high), low: Math.round(low), label, kind };
}
