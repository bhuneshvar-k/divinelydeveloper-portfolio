"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, Globe, Signal } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { profile } from "@/lib/data";
import { APP_BY_ID } from "./apps";
import { Bot } from "./bot";
import { OsProvider } from "./os-context";
import type { AppId } from "./windows";

const GRID_APPS: AppId[] = ["home", "about", "experience"];
const DOCK_APPS: AppId[] = ["ask", "projects", "skills", "contact"];

const [GITHUB, LINKEDIN] = profile.links;

const formatTime = (date: Date): string => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

export function MobileHome() {
  const [openApp, setOpenApp] = useState<AppId | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  const api = useMemo(() => ({ open: (id: AppId) => setOpenApp(id === "apps" ? null : id) }), []);

  return (
    <OsProvider value={api}>
      <div
        className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-bg text-text"
        style={{
          backgroundImage:
            "radial-gradient(70% 40% at 15% 0%, rgba(197,183,158,0.14), transparent 70%), radial-gradient(60% 40% at 100% 100%, rgba(255,255,255,0.04), transparent 70%)",
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <StatusBar time={now ? formatTime(now) : ""} />

        <main className="no-scrollbar flex-1 overflow-y-auto px-5 pb-48" aria-label="Home screen">
          <section className="grid grid-cols-[0.9fr_1.6fr] gap-3" aria-label="Widgets">
            <div className="paper flex aspect-square flex-col justify-between rounded-3xl bg-[#c5b79e] p-4 text-[#191816]">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em]">{now ? now.toLocaleDateString("en-US", { weekday: "long" }) : ""}</p>
              <p className="font-serif text-5xl leading-none">{now ? now.getDate() : ""}</p>
              <p className="border-t border-black/20 pt-2 text-[11px] font-medium uppercase tracking-[0.14em]">
                {now ? now.toLocaleDateString("en-US", { month: "long" }) : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenApp("about")}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.06] p-4 text-left"
            >
              <span>
                <span className="font-serif text-lg leading-tight">Hi, I&apos;m {profile.name}</span>
                <span className="mt-1 block text-xs text-muted">{profile.role}</span>
              </span>
              <span className="text-sm leading-snug text-muted">A portfolio you can query. Ask it anything about my work.</span>
            </button>
          </section>

          <h2 className="label mt-8">Applications</h2>
          <ul className="mt-4 grid grid-cols-3 gap-y-6">
            {GRID_APPS.map((id) => (
              <li key={id}>
                <AppIcon id={id} onOpen={() => setOpenApp(id)} />
              </li>
            ))}
            <li>
              <LinkIcon label="GitHub" glyph="GH" href={GITHUB.href} />
            </li>
            <li>
              <LinkIcon label="LinkedIn" glyph="in" href={LINKEDIN.href} />
            </li>
            <li>
              <LinkIcon label="This site's source" glyph={<Globe className="size-6" strokeWidth={1.5} />} href="https://github.com/bhuneshvar-k/divinelydeveloper-portfolio" />
            </li>
          </ul>
        </main>

        <Bot
          onActivate={() => setOpenApp("ask")}
          className="absolute bottom-28 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center"
        />

        <nav aria-label="Dock" className="absolute inset-x-4 bottom-4 z-20" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
          <ul className="flex items-center justify-around rounded-[2rem] border border-white/10 bg-white/[0.07] p-3 backdrop-blur-2xl">
            {DOCK_APPS.map((id) => (
              <li key={id}>
                <AppIcon id={id} onOpen={() => setOpenApp(id)} hideLabel />
              </li>
            ))}
          </ul>
        </nav>

        <AnimatePresence>{openApp && <AppSheet key={openApp} id={openApp} onClose={() => setOpenApp(null)} />}</AnimatePresence>
      </div>
    </OsProvider>
  );
}

function StatusBar({ time }: { time: string }) {
  return (
    <header className="relative flex h-12 shrink-0 items-center justify-between px-7 text-[15px] font-semibold">
      <time suppressHydrationWarning>{time}</time>
      <span className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black px-4 py-1.5 text-xs font-medium tracking-wide text-muted ring-1 ring-white/10">
        {profile.name}
      </span>
      <Signal className="size-4 text-muted" aria-hidden />
    </header>
  );
}

function AppIcon({ id, onOpen, hideLabel = false }: { id: AppId; onOpen: () => void; hideLabel?: boolean }) {
  const { title, icon: Icon, tile } = APP_BY_ID[id];
  return (
    <button type="button" onClick={onOpen} aria-label={`Open ${title}`} className="flex w-full flex-col items-center gap-2 active:scale-95">
      <span className={`flex size-16 items-center justify-center rounded-[1.1rem] border border-black/20 shadow-lg ${tile}`}>
        <Icon className="size-7" strokeWidth={1.5} />
      </span>
      {!hideLabel && <span className="text-[13px]">{title}</span>}
    </button>
  );
}

function LinkIcon({ label, glyph, href }: { label: string; glyph: ReactNode; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className="flex flex-col items-center gap-2 active:scale-95">
      <span className="flex size-16 items-center justify-center rounded-[1.1rem] border border-black/20 bg-[#25231f] font-serif text-xl text-[#c5b79e] shadow-lg">
        {glyph}
      </span>
      <span className="text-[13px]">{label}</span>
    </a>
  );
}

function AppSheet({ id, onClose }: { id: AppId; onClose: () => void }) {
  const { title, Content } = APP_BY_ID[id];
  return (
    <motion.section
      role="dialog"
      aria-label={title}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 380, damping: 38 }}
      className="paper absolute inset-0 z-30 flex flex-col bg-bg text-text"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <header className="relative flex h-12 shrink-0 items-center border-b border-line bg-surface px-2">
        <button type="button" onClick={onClose} className="flex items-center gap-0.5 rounded-md px-2 py-2 text-sm text-accent" aria-label="Back to home screen">
          <ChevronLeft className="size-5" />
          Home
        </button>
        <h2 className="pointer-events-none absolute inset-x-0 text-center text-[15px] font-medium">{title}</h2>
      </header>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <Content />
      </div>
    </motion.section>
  );
}
