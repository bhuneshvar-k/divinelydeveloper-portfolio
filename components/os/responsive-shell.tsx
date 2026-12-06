"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { Desktop } from "./desktop";
import { MobileHome } from "./mobile-home";

const DESKTOP_QUERY = "(min-width: 900px) and (min-height: 560px)";

const subscribe = (notify: () => void): (() => void) => {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

const getSnapshot = (): boolean => window.matchMedia(DESKTOP_QUERY).matches;
const getServerSnapshot = (): boolean => false;

const subscribeNever = (): (() => void) => () => {};
const hydratedOnClient = (): boolean => true;

/**
 * Anyone without JavaScript, and crawlers, get the plain stacked page.
 * Once hydrated, large screens get the desktop and small screens a phone home screen.
 */
export function ResponsiveShell({ stacked }: { stacked: ReactNode }) {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(subscribeNever, hydratedOnClient, getServerSnapshot);

  useEffect(() => {
    document.body.style.overflow = hydrated ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hydrated]);

  return (
    <>
      <div hidden={hydrated}>{stacked}</div>
      {hydrated && (isDesktop ? <Desktop /> : <MobileHome />)}
    </>
  );
}
