"use client";

import { APPS } from "./apps";
import type { AppId, WindowState } from "./windows";

interface DockProps {
  state: WindowState;
  onSelect: (id: AppId) => void;
}

export function Dock({ state, onSelect }: DockProps) {
  return (
    <nav aria-label="Dock" className="absolute inset-x-0 bottom-3 z-[1000] flex justify-center px-3">
      <ul className="flex items-end gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-2.5 py-2 backdrop-blur-2xl">
        {APPS.map(({ id, title, icon: Icon, tile }) => {
          const flags = state.windows[id];
          return (
            <li key={id} className={`group relative ${id === "apps" ? "ml-1.5 border-l border-white/10 pl-3.5" : ""}`}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                aria-label={flags.open ? `${title} (open)` : `Open ${title}`}
                className={`flex size-12 origin-bottom items-center justify-center rounded-xl border border-black/20 ${tile} shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110 focus-visible:-translate-y-0.5 focus-visible:scale-110 md:size-[52px]`}
              >
                <Icon className="size-6" strokeWidth={1.5} />
              </button>
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-12 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#1b1a18] px-2.5 py-1 text-xs text-text opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
              >
                {title}
              </span>
              <span
                aria-hidden
                className={`absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition-opacity ${
                  flags.open ? "opacity-100" : "opacity-0"
                }`}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
