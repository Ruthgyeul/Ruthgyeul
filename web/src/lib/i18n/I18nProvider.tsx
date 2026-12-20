"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ClientContent } from "../content";

const I18nContext = createContext<ClientContent | null>(null);

/**
 * Hands the current locale's client content to client components. Rendered
 * once by each root document (the `[lang]` layout and the global 404 page).
 */
export function I18nProvider({ value, children }: { value: ClientContent; children: ReactNode }) {
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Content for the current locale; only valid below an `I18nProvider`. */
export function useI18n(): ClientContent {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
