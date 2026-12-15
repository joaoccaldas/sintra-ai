"use client";

import { createContext, useContext, ReactNode } from "react";
import translations, { type Locale, type Translations } from "@/lib/i18n";
import { BUILD_LOCALE, editionPath } from "@/lib/constants";

const LOCALE_KEY = "sintra_locale"; // storage key kept for existing visitors

interface LanguageCtx {
  locale: Locale;
  t:      Translations;
  /** Navigate to the same page in another language edition. */
  switchTo: (target: Locale) => void;
  /** Back-compat: cycles pt → en → es. */
  toggle: () => void;
}

function go(target: Locale) {
  try { localStorage.setItem(LOCALE_KEY, target); } catch { /* private mode */ }
  window.location.assign(editionPath(window.location.pathname, target) + window.location.search + window.location.hash);
}

const Ctx = createContext<LanguageCtx>({
  locale: BUILD_LOCALE,
  t: translations[BUILD_LOCALE],
  switchTo: () => {},
  toggle: () => {},
});

/**
 * The language is fixed per exported edition (pt-BR at the root, /en, /es),
 * so server HTML, <html lang> and links are already correct for crawlers.
 * Switching language is a real navigation to the other edition's URL.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const order: Locale[] = ["pt", "en", "es"];
  const next = order[(order.indexOf(BUILD_LOCALE) + 1) % order.length];
  return (
    <Ctx.Provider value={{ locale: BUILD_LOCALE, t: translations[BUILD_LOCALE], switchTo: go, toggle: () => go(next) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useLanguage() {
  return useContext(Ctx);
}
