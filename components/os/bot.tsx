"use client";

import { useEffect, useRef, useState } from "react";

const MAX_LOOK = 2.5;

interface BotProps {
  onActivate: () => void;
  /** Position and alignment classes for the bot wrapper. */
  className?: string;
}

export function Bot({ onActivate, className = "absolute bottom-24 right-6 z-[900] flex flex-col items-end" }: BotProps) {
  const botRef = useRef<HTMLButtonElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [greeting, setGreeting] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setGreeting(true), 1800);
    const hide = setTimeout(() => setGreeting(false), 9000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const rect = botRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const length = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, length / 200);
      setLook({ x: (dx / length) * MAX_LOOK * strength, y: (dy / length) * MAX_LOOK * strength });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className={className}>
      {greeting && (
        <p role="status" className="paper mb-1 mr-2 max-w-48 rounded-xl rounded-br-sm border border-black/10 bg-bg px-3 py-2 text-xs leading-snug text-text shadow-xl">
          Hi, I&apos;m the résumé bot. Ask me anything about this work.
        </p>
      )}
      <button
        ref={botRef}
        type="button"
        onClick={() => {
          setGreeting(false);
          onActivate();
        }}
        aria-label="Open the assistant: Ask my database"
        className="bot-float group rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        style={{ animation: "bot-float 4s ease-in-out infinite" }}
      >
        <svg viewBox="0 0 64 76" width="56" height="66" aria-hidden className="drop-shadow-[0_8px_14px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105">
          <line x1="32" y1="4" x2="32" y2="13" stroke="#b8b1a5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="4" r="3" fill="#c5b79e" />
          <rect x="9" y="13" width="46" height="36" rx="13" fill="#e7e2d7" stroke="#b8b1a5" strokeWidth="1.5" />
          <rect x="15" y="20" width="34" height="22" rx="8" fill="#1b1a18" />
          <g style={{ transform: `translate(${look.x}px, ${look.y}px)` }}>
            <ellipse className="bot-eye" cx="25" cy="31" rx="3" ry="3.6" fill="#c5b79e" style={{ transformOrigin: "25px 31px", animation: "bot-blink 5s infinite" }} />
            <ellipse className="bot-eye" cx="39" cy="31" rx="3" ry="3.6" fill="#c5b79e" style={{ transformOrigin: "39px 31px", animation: "bot-blink 5s infinite" }} />
          </g>
          <rect x="19" y="52" width="26" height="18" rx="7" fill="#d6d0c4" stroke="#b8b1a5" strokeWidth="1.5" />
          <circle cx="32" cy="61" r="2" fill="#76654d" />
        </svg>
      </button>
    </div>
  );
}
