"use client";

import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSun, Moon, Snowflake, Sun, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { CANNED_QUESTIONS } from "@/lib/facts/questions";
import { queueAsk } from "@/lib/ask/bridge";
import type { Weather, WeatherKind } from "@/lib/weather";
import type { AppId } from "./windows";

const SUGGESTED = CANNED_QUESTIONS.slice(0, 4);

const WEATHER_ICONS: Record<WeatherKind, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  partly: CloudSun,
  cloud: Cloud,
  rain: CloudRain,
  snow: Snowflake,
  fog: CloudFog,
  storm: CloudLightning,
};

type WeatherState = { status: "loading" } | { status: "unavailable" } | { status: "ready"; city: string; weather: Weather };

function useWeather(): WeatherState {
  const [state, setState] = useState<WeatherState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/weather", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("unavailable"))))
      .then(({ city, ...weather }: { city: string } & Weather) => setState({ status: "ready", city, weather }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "unavailable" });
      });
    return () => controller.abort();
  }, []);

  return state;
}

function DateTile() {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);
  return (
    <section className="flex aspect-square flex-col justify-between rounded-2xl bg-[#c5b79e] p-3.5 text-[#191816] shadow-xl">
      <p className="text-[10px] font-medium uppercase tracking-[0.14em]">{today?.toLocaleDateString("en-US", { weekday: "long" })}</p>
      <p className="font-serif text-4xl leading-none">{today?.getDate()}</p>
      <p className="border-t border-black/20 pt-1.5 text-[10px] font-medium uppercase tracking-[0.14em]">
        {today?.toLocaleDateString("en-US", { month: "long" })}
      </p>
    </section>
  );
}

function WeatherTile() {
  const state = useWeather();
  const ready = state.status === "ready";
  const Icon = ready ? WEATHER_ICONS[state.weather.kind] : Cloud;
  return (
    <section
      aria-label="Weather"
      className="paper flex aspect-square flex-col justify-between rounded-2xl border border-black/10 bg-bg/95 p-3.5 text-text shadow-xl backdrop-blur"
    >
      {ready ? (
        <>
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{state.city}</p>
          <div>
            <p className="font-serif text-4xl leading-none">{state.weather.temperature}°</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <Icon className="size-3.5" strokeWidth={1.5} aria-hidden />
              {state.weather.label}
            </p>
          </div>
          <p className="text-[11px] text-muted">
            H {state.weather.high}° · L {state.weather.low}°
          </p>
        </>
      ) : (
        <>
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">Weather</p>
          <Icon className="size-8 text-muted/60" strokeWidth={1.25} aria-hidden />
          <p className="text-[11px] text-muted">{state.status === "loading" ? "Checking the sky…" : "Unavailable right now"}</p>
        </>
      )}
    </section>
  );
}

export function Widgets({ onOpen }: { onOpen: (id: AppId) => void }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }));
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside aria-label="Widgets" className="paper absolute text-text right-4 top-3 z-[1] hidden w-60 flex-col gap-3 min-[1360px]:flex">
      <div className="grid grid-cols-2 gap-3">
        <DateTile />
        <WeatherTile />
      </div>
      <section className="rounded-2xl border border-black/10 bg-bg/95 p-4 shadow-xl backdrop-blur">
        <p className="label">Now</p>
        <p className="mt-2 font-serif text-lg leading-tight">{profile.role}</p>
        <p className="mt-1 text-xs text-muted">
          {profile.location} · <time suppressHydrationWarning>{time}</time> IST
        </p>
      </section>
      <section className="rounded-2xl border border-black/10 bg-bg/95 p-4 shadow-xl backdrop-blur">
        <p className="label">Try asking</p>
        <ul className="mt-2 space-y-0.5">
          {SUGGESTED.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => {
                  onOpen("ask");
                  queueAsk(item.label);
                }}
                className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-text/5"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border border-black/10 bg-bg/95 p-4 text-sm shadow-xl backdrop-blur">
        <p className="label">Shortcuts</p>
        <dl className="mt-2 space-y-1.5">
          <div className="flex justify-between">
            <dt className="text-muted">Ask anything</dt>
            <dd><kbd className="font-mono text-xs">⌘K</kbd></dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Open an item</dt>
            <dd className="text-xs">double-click</dd>
          </div>
        </dl>
      </section>
    </aside>
  );
}
