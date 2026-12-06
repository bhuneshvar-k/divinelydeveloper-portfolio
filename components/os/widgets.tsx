"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { CANNED_QUESTIONS } from "@/lib/facts/questions";
import { queueAsk } from "@/lib/ask/bridge";
import type { AppId } from "./windows";

const SUGGESTED = CANNED_QUESTIONS.slice(0, 4);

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
