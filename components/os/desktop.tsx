"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { APPS } from "./apps";
import { Dock } from "./dock";
import { MenuBar } from "./menu-bar";
import { OsProvider } from "./os-context";
import { OsWindow } from "./os-window";
import { activeWindow, initialState, windowReducer, type AppId } from "./windows";

const BASE_Z = 10;

export function Desktop() {
  const [state, dispatch] = useReducer(windowReducer, initialState, (base) =>
    windowReducer(windowReducer(base, { type: "open", id: "home" }), { type: "open", id: "ask" }),
  );
  const boundsRef = useRef<HTMLDivElement>(null);
  const activeId = activeWindow(state);

  const open = useCallback((id: AppId) => dispatch({ type: "open", id }), []);
  const api = useMemo(() => ({ open }), [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open("ask");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <OsProvider value={api}>
      <div
        ref={boundsRef}
        className="fixed inset-0 z-50 overflow-hidden bg-[#0b0d10] text-text"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 20% 15%, rgba(126,224,176,0.16), transparent 70%), radial-gradient(50% 45% at 85% 80%, rgba(99,102,241,0.18), transparent 70%), radial-gradient(40% 40% at 70% 10%, rgba(14,165,233,0.10), transparent 70%)",
        }}
      >
        <MenuBar activeId={activeId} onOpen={open} />
        <main className="absolute inset-x-0 bottom-0 top-7" aria-label="Desktop">
          {APPS.map((app) => (
            <OsWindow
              key={app.id}
              app={app}
              flags={state.windows[app.id]}
              active={activeId === app.id}
              zIndex={BASE_Z + state.order.indexOf(app.id)}
              boundsRef={boundsRef}
              onFocus={() => dispatch({ type: "focus", id: app.id })}
              onClose={() => dispatch({ type: "close", id: app.id })}
              onMinimize={() => dispatch({ type: "minimize", id: app.id })}
              onToggleMaximize={() => dispatch({ type: "toggleMaximize", id: app.id })}
            />
          ))}
        </main>
        <Dock state={state} onSelect={open} />
      </div>
    </OsProvider>
  );
}
