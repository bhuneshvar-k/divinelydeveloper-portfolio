"use client";

import { useState } from "react";
import { APP_BY_ID } from "./apps";
import type { AppId } from "./windows";

const ICON_IDS: AppId[] = ["about", "projects", "experience", "contact"];

export function DesktopIcons({ onOpen }: { onOpen: (id: AppId) => void }) {
  const [selected, setSelected] = useState<AppId | null>(null);
  return (
    <ul aria-label="Desktop items" className="absolute left-4 top-3 z-[1] flex flex-col gap-3" onClick={() => setSelected(null)}>
      {ICON_IDS.map((id) => {
        const { title, icon: Icon, tile } = APP_BY_ID[id];
        return (
          <li key={id}>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setSelected(id);
              }}
              onDoubleClick={() => onOpen(id)}
              onKeyDown={(event) => event.key === "Enter" && onOpen(id)}
              aria-label={`${title} (double-click to open)`}
              className="flex w-20 flex-col items-center gap-1.5 rounded-lg p-1.5 text-center"
            >
              <span className={`flex size-11 items-center justify-center rounded-xl border border-black/20 ${tile} shadow-md`}>
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
              <span className={`rounded px-1.5 text-[12px] leading-tight text-text ${selected === id ? "bg-accent/30" : ""}`}>{title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
