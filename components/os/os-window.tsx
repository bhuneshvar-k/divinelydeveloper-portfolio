"use client";

import { AnimatePresence, motion, useDragControls } from "motion/react";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";
import type { RefObject } from "react";
import type { AppDefinition } from "./apps";
import type { WindowFlags } from "./windows";

interface OsWindowProps {
  app: AppDefinition;
  flags: WindowFlags;
  active: boolean;
  zIndex: number;
  boundsRef: RefObject<HTMLDivElement | null>;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
}

const MENU_BAR_HEIGHT = 28;
const DOCK_CLEARANCE = 104;

export function OsWindow({ app, flags, active, zIndex, boundsRef, onFocus, onClose, onMinimize, onToggleMaximize }: OsWindowProps) {
  const controls = useDragControls();
  const { Content } = app;

  const placement = flags.maximized
    ? { left: 8, top: 8, width: "calc(100% - 16px)", height: `calc(100% - ${DOCK_CLEARANCE - 8}px)` }
    : {
        left: `max(12px, calc(50% - ${app.width / 2}px + ${app.offsetX}px))`,
        top: 16 + app.offsetY,
        width: `min(${app.width}px, calc(100% - 24px))`,
        height: `min(${app.height}px, calc(100% - ${DOCK_CLEARANCE + 16}px - ${app.offsetY}px))`,
      };

  return (
    <AnimatePresence>
      {flags.open && (
        <motion.section
          key={flags.maximized ? "maximized" : "floating"}
          role="dialog"
          aria-label={app.title}
          // @ts-expect-error `inert` is valid HTML but missing from this React typing
          inert={flags.minimized ? "" : undefined}
          drag={!flags.maximized}
          dragControls={controls}
          dragListener={false}
          dragMomentum={false}
          dragElastic={0}
          dragConstraints={boundsRef}
          onPointerDownCapture={onFocus}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={flags.minimized ? { opacity: 0, scale: 0.6, y: 320 } : { opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          style={{ ...placement, zIndex, position: "absolute", pointerEvents: flags.minimized ? "none" : "auto" }}
          className={`flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#14161a]/90 backdrop-blur-xl ${
            active ? "shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]" : "opacity-95 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]"
          }`}
        >
          <header
            onPointerDown={(event) => {
              if ((event.target as HTMLElement).closest("button")) return;
              controls.start(event);
            }}
            onDoubleClick={onToggleMaximize}
            className={`group relative flex h-10 shrink-0 select-none items-center border-b border-white/10 px-3 ${
              flags.maximized ? "" : "cursor-grab active:cursor-grabbing"
            }`}
          >
            <div className="flex gap-2">
              <TrafficLight label={`Close ${app.title}`} color="bg-[#ff5f57]" onClick={onClose} icon={<X className="size-2" strokeWidth={4} />} />
              <TrafficLight label={`Minimize ${app.title}`} color="bg-[#febc2e]" onClick={onMinimize} icon={<Minus className="size-2" strokeWidth={4} />} />
              <TrafficLight
                label={flags.maximized ? `Restore ${app.title}` : `Maximize ${app.title}`}
                color="bg-[#28c840]"
                onClick={onToggleMaximize}
                icon={flags.maximized ? <Minimize2 className="size-2" strokeWidth={4} /> : <Maximize2 className="size-2" strokeWidth={4} />}
              />
            </div>
            <h2 className={`pointer-events-none absolute inset-x-0 text-center text-[13px] font-medium ${active ? "text-text" : "text-muted"}`}>
              {app.title}
            </h2>
          </header>
          <div className="min-h-0 flex-1 overflow-auto">
            <Content />
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

interface TrafficLightProps {
  label: string;
  color: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function TrafficLight({ label, color, icon, onClick }: TrafficLightProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-3 items-center justify-center rounded-full text-black/60 ${color}`}
    >
      <span className="opacity-0 transition-opacity group-hover:opacity-100">{icon}</span>
    </button>
  );
}
