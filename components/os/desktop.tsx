"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { APPS } from "./apps";
import { Bot } from "./bot";
import { DesktopIcons } from "./desktop-icons";
import { Dock } from "./dock";
import { MenuBar } from "./menu-bar";
import { OsProvider } from "./os-context";
import { OsWindow } from "./os-window";
import { Widgets } from "./widgets";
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
        className="fixed inset-0 z-50 overflow-hidden bg-bg text-text"
        style={{
          backgroundImage:
            "radial-gradient(55% 60% at 18% 12%, rgba(197,183,158,0.13), transparent 70%), radial-gradient(70% 60% at 100% 100%, rgba(255,255,255,0.04), transparent 70%)",
        }}
      >
        <MenuBar
          activeId={activeId}
          openIds={state.order}
          onOpen={open}
          onMinimizeAll={() => state.order.forEach((id) => dispatch({ type: "minimize", id }))}
          onCloseAll={() => [...state.order].forEach((id) => dispatch({ type: "close", id }))}
        />
        <main className="absolute inset-x-0 bottom-0 top-7" aria-label="Desktop">
          <DesktopIcons onOpen={open} />
          <Widgets onOpen={open} />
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
        <Bot onActivate={() => open("ask")} />
        <Dock state={state} onSelect={open} />
      </div>
    </OsProvider>
  );
}
