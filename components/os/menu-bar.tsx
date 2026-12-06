"use client";

import { Maximize, Search, Sparkles } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/lib/data";
import { APPS, APP_BY_ID } from "./apps";
import type { AppId } from "./windows";

const REPO_URL = "https://github.com/bhuneshvar-k/divinelydeveloper-portfolio";

interface MenuBarProps {
  activeId: AppId | null;
  openIds: AppId[];
  onOpen: (id: AppId) => void;
  onMinimizeAll: () => void;
  onCloseAll: () => void;
}

type MenuItem = { label: string; hint?: string; onSelect?: () => void; href?: string } | "separator";
interface Menu {
  id: string;
  label: ReactNode;
  items: MenuItem[];
}

const formatClock = (date: Date): string =>
  date.toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export function MenuBar({ activeId, openIds, onOpen, onMinimizeAll, onCloseAll }: MenuBarProps) {
  const [clock, setClock] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = () => setClock(formatClock(new Date()));
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpenMenu(null);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  };

  const menus: Menu[] = [
    {
      id: "brand",
      label: (
        <span className="flex size-[18px] items-center justify-center rounded-full border border-accent/70 font-serif text-[11px] leading-none text-accent">
          {profile.name.charAt(0)}
        </span>
      ),
      items: [
        { label: `About ${profile.name}`, onSelect: () => onOpen("about") },
        { label: "Ask my database", hint: "⌘K", onSelect: () => onOpen("ask") },
        "separator",
        { label: "Applications", onSelect: () => onOpen("apps") },
      ],
    },
    {
      id: "file",
      label: "File",
      items: [
        { label: "Email me", href: `mailto:${profile.email}` },
        ...profile.links.map((link) => ({ label: `Open ${link.label}`, href: link.href })),
        "separator",
        { label: "Close all windows", onSelect: onCloseAll },
      ],
    },
    {
      id: "view",
      label: "View",
      items: [{ label: "Toggle full screen", onSelect: toggleFullscreen }],
    },
    {
      id: "window",
      label: "Window",
      items: [
        { label: "Minimize all", onSelect: onMinimizeAll },
        "separator",
        ...APPS.map((app) => ({
          label: `${openIds.includes(app.id) ? "• " : "  "}${app.title}`,
          onSelect: () => onOpen(app.id),
        })),
      ],
    },
    {
      id: "help",
      label: "Help",
      items: [
        { label: "Try a question", hint: "⌘K", onSelect: () => onOpen("ask") },
        { label: "View the source", href: REPO_URL },
      ],
    },
  ];

  return (
    <header
      ref={barRef}
      className="absolute inset-x-0 top-0 z-[1100] flex h-7 items-center justify-between border-b border-white/[0.06] bg-black/40 px-2 text-[13px] text-text backdrop-blur-xl"
    >
      <nav aria-label="System menus" className="flex items-center">
        {menus.map((menu, index) => (
          <Fragment key={menu.id}>
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openMenu === menu.id}
                onClick={() => setOpenMenu(openMenu === menu.id ? null : menu.id)}
                onMouseEnter={() => openMenu && setOpenMenu(menu.id)}
                className={`flex h-6 items-center rounded px-2.5 hover:bg-white/10 ${openMenu === menu.id ? "bg-white/10" : ""}`}
              >
                {menu.label}
              </button>
              {openMenu === menu.id && <Dropdown items={menu.items} onDone={() => setOpenMenu(null)} />}
            </div>
            {index === 0 && (
              <strong className="whitespace-nowrap px-2.5 font-semibold">{activeId ? APP_BY_ID[activeId].title : "Desktop"}</strong>
            )}
          </Fragment>
        ))}
      </nav>
      <div className="flex items-center gap-1 text-muted">
        <button
          type="button"
          onClick={() => onOpen("ask")}
          className="mr-1 flex h-5 items-center gap-1.5 rounded-full border border-accent/40 px-2.5 text-[12px] text-accent hover:bg-accent/10"
        >
          <Sparkles className="size-3" />
          Ask AI
        </button>
        {profile.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded px-2 py-0.5 hover:bg-white/10 hover:text-text"
          >
            {link.label}
          </a>
        ))}
        <button type="button" onClick={toggleFullscreen} aria-label="Toggle full screen" className="rounded p-1.5 hover:bg-white/10 hover:text-text">
          <Maximize className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onOpen("ask")}
          aria-label="Search and ask (Command or Control K)"
          className="flex items-center gap-1.5 rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-text"
        >
          <Search className="size-3.5" />
          <kbd className="font-mono text-[11px]">⌘K</kbd>
        </button>
        <time suppressHydrationWarning className="pl-2 pr-2 text-text">
          {clock}
        </time>
      </div>
    </header>
  );
}

function Dropdown({ items, onDone }: { items: MenuItem[]; onDone: () => void }) {
  return (
    <ul role="menu" className="absolute left-0 top-full z-10 mt-0.5 min-w-52 rounded-lg border border-white/10 bg-[#171614]/95 p-1 text-[13px] shadow-2xl backdrop-blur-xl">
      {items.map((item, index) => {
        if (item === "separator") return <li key={index} role="separator" className="my-1 h-px bg-white/10" />;
        const content = (
          <>
            <span className="whitespace-pre">{item.label}</span>
            {item.hint && <span className="ml-6 font-mono text-[11px] text-muted">{item.hint}</span>}
          </>
        );
        const className = "flex w-full items-center justify-between rounded px-2.5 py-1 text-left text-text hover:bg-white/10";
        return (
          <li key={index} role="none">
            {item.href ? (
              <a role="menuitem" href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" onClick={onDone} className={className}>
                {content}
              </a>
            ) : (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  item.onSelect?.();
                  onDone();
                }}
                className={className}
              >
                {content}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
