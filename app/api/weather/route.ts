import { NextResponse } from "next/server";
import { parseCoordinates, parseForecast, type Coordinates } from "@/lib/weather";

export const dynamic = "force-dynamic";

const FALLBACK: Coordinates = { latitude: 12.97, longitude: 77.59 };
const FALLBACK_CITY = "Bengaluru";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const REVALIDATE_SECONDS = 600;
const TIMEOUT_MS = 5000;

/**
 * Weather for the visitor's approximate location.
 * Location comes from the hosting platform's IP geolocation headers, so there is no
 * browser permission prompt and the visitor's IP never reaches a third party.
 * Only coordinates rounded to two decimals are sent to Open-Meteo.
 */
export async function GET(request: Request): Promise<NextResponse> {
  const headers = request.headers;
  const located = parseCoordinates(headers.get("x-vercel-ip-latitude"), headers.get("x-vercel-ip-longitude"));
  const coordinates = located ?? FALLBACK;
  const rawCity = headers.get("x-vercel-ip-city");
  const city = located && rawCity ? safeDecode(rawCity) : FALLBACK_CITY;

  const url = new URL(FORECAST_URL);
  url.searchParams.set("latitude", String(coordinates.latitude));
  url.searchParams.set("longitude", String(coordinates.longitude));
  url.searchParams.set("current", "temperature_2m,weather_code,is_day");
  url.searchParams.set("daily", "temperature_2m_max,temperature_2m_min");
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "1");

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return unavailable();
    const weather = parseForecast(await response.json());
    if (!weather) return unavailable();
    return NextResponse.json(
      { ok: true, city, approximate: located === null, ...weather },
      { headers: { "Cache-Control": "private, max-age=600" } },
    );
  } catch {
    return unavailable();
  }
}

function unavailable(): NextResponse {
  return NextResponse.json({ ok: false }, { status: 503 });
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
