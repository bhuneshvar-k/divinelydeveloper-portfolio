"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { Desktop } from "./desktop";

const DESKTOP_QUERY = "(min-width: 900px) and (min-height: 560px)";

const subscribe = (notify: () => void): (() => void) => {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

const getSnapshot = (): boolean => window.matchMedia(DESKTOP_QUERY).matches;
const getServerSnapshot = (): boolean => false;

/**
 * Small screens, and anyone without JavaScript, get the plain stacked page.
 * Large screens get the desktop on top of it once the page has hydrated.
 */
export function ResponsiveShell({ stacked }: { stacked: ReactNode }) {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.body.style.overflow = isDesktop ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDesktop]);

  return (
    <>
      <div hidden={isDesktop}>{stacked}</div>
      {isDesktop && <Desktop />}
    </>
  );
}
