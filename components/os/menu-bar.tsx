"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { APP_BY_ID } from "./apps";
import type { AppId } from "./windows";

interface MenuBarProps {
  activeId: AppId | null;
  onOpen: (id: AppId) => void;
}

const formatClock = (date: Date): string =>
  date.toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export function MenuBar({ activeId, onOpen }: MenuBarProps) {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => setClock(formatClock(new Date()));
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="absolute inset-x-0 top-0 z-[1100] flex h-7 items-center justify-between border-b border-white/[0.06] bg-black/40 px-4 text-[13px] text-text backdrop-blur-xl">
      <div className="flex items-center gap-5">
        <button type="button" onClick={() => onOpen("home")} className="font-mono font-semibold">
          {profile.name}
          <span className="text-accent">.</span>
        </button>
        <span className="font-semibold">{activeId ? APP_BY_ID[activeId].title : "Desktop"}</span>
      </div>
      <div className="flex items-center gap-4 text-muted">
        <a href={profile.links[0].href} target="_blank" rel="noopener noreferrer" className="hover:text-text">
          {profile.links[0].label}
        </a>
        <a href={profile.links[1].href} target="_blank" rel="noopener noreferrer" className="hover:text-text">
          {profile.links[1].label}
        </a>
        <button
          type="button"
          onClick={() => onOpen("ask")}
          aria-label="Ask my database (Command or Control K)"
          className="flex items-center gap-1.5 hover:text-text"
        >
          <Search className="size-3.5" />
          <kbd className="font-mono text-[11px]">⌘K</kbd>
        </button>
        <time suppressHydrationWarning>{clock}</time>
      </div>
    </header>
  );
}
