"use client";

import { createContext, useContext } from "react";
import type { AppId } from "./windows";

interface OsApi {
  open: (id: AppId) => void;
}

const OsContext = createContext<OsApi | null>(null);

export const OsProvider = OsContext.Provider;

export function useOs(): OsApi {
  const api = useContext(OsContext);
  if (!api) throw new Error("useOs must be used inside the desktop");
  return api;
}
