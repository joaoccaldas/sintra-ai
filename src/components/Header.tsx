"use client";

import { useState, useEffect } from "react";
import { Search, Bookmark, Globe } from "lucide-react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import SintraBrandLockup from "./SintraBrandLockup";
import MobileDock from "./MobileDock";
import { useLanguage } from "@/context/LanguageContext";
import { useSavedPrompts } from "@/context/SavedPromptsContext";
import { BASE_PATH } from "@/lib/constants";
import type { Translations } from "@/lib/i18n";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const SavedPanel = dynamic(() => import("./SavedPanel"), { ssr: false });

interface Props { total: number; }

const PATH_LABEL_KEY: Record<string, keyof Translations> = {
  knowledge: "side_knowledge", agents: "side_agents",
  news: "side_news", live: "side_live", automate: "side_automate", weekly: "side_weekly", topics: "side_topics",
  "ai-history": "side_history", "ai-labs": "side_labs", research: "side_research",
  learn: "side_learn", guides: "side_guides", resources: "side_resources", concepts: "side_concepts",
  tools: "side_tools", models: "side_models", claude: "side_claude", "google-ai-tools": "side_google",
  "token-calculator": "side_costcalc", collections: "side_collections", prompts: "side_prompt", videos: "side_videos",
};

function activeSegment(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "sintra-ai") segments.shift();
  if (segments[0] === "en" || segments[0] === "es") segments.shift();
  return segments[0] ?? "";
}

export default function Header({ total: _total }: Props) {
  const { locale, switchTo, t } = useLanguage();
  const { saved } = useSavedPrompts();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [savedPanelOpen, setSavedPanelOpen] = useState(false);
  // The palette carries the whole search index (every prompt, news item, tool,
  // concept) and the saved panel the prompt library: ~1.5 MB of JS together.
  // Mount each only once it has been opened, so pages don't download them up front.
  const [paletteMounted, setPaletteMounted] = useState(false);
  const [savedPanelMounted, setSavedPanelMounted] = useState(false);
  useEffect(() => { if (paletteOpen) setPaletteMounted(true); }, [paletteOpen]);
  useEffect(() => { if (savedPanelOpen) setSavedPanelMounted(true); }, [savedPanelOpen]);
  const preloadPalette = () => { void import("./CommandPalette"); };
  const preloadSavedPanel = () => { void import("./SavedPanel"); };

  const segment = activeSegment(pathname);
  const crumbKey = PATH_LABEL_KEY[segment];
  const crumb = crumbKey ? (t[crumbKey] as string) : undefined;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    // Other components (e.g. the 404 page) can open search without a keyboard.
    const onOpenSearch = () => setPaletteOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("praca:open-search", onOpenSearch);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("praca:open-search", onOpenSearch);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-3 focus:py-2 focus:rounded focus:bg-steel focus:text-fg-1 focus:outline focus:outline-violet-bright"
      >
        {t.hdr_skip}
      </a>

      <header
        className={[
          "sintra-header fixed top-0 right-0 z-30 h-16 flex items-center transition-all duration-200",
          "left-0 lg:left-[var(--sidebar-w)]",
          scrolled
            ? "bg-abyss/80 backdrop-blur-[14px] border-b border-violet/[0.10]"
            : "bg-transparent",
        ].join(" ")}
        style={{ transition: "left 240ms cubic-bezier(0.22,1,0.36,1), background 200ms" }}
      >
        <div className="w-full px-4 md:px-6 flex items-center gap-2 md:gap-3">
          <a href={BASE_PATH + "/"} aria-label="Praça IA, by ond.ai, início" className="lg:hidden flex items-center gap-2 min-w-0 shrink-0">
            <SintraBrandLockup compact />
          </a>

          {crumb && (
            <>
              <span className="hidden md:block h-4 w-px bg-hairline" />
              <span className="hidden md:block font-mono text-[11px] tracking-[0.10em] uppercase text-fg-4 truncate">
                {crumb}
              </span>
            </>
          )}

          <div className="flex-1" />

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            onPointerEnter={preloadPalette}
            onFocus={preloadPalette}
            className="flex items-center gap-2 h-9 px-3 rounded-lg border border-hairline text-fg-4 hover:text-fg-2 hover:border-violet/30 transition-colors"
            aria-label={t.hdr_open_search}
          >
            <Search size={14} />
            <span className="hidden sm:inline font-mono text-[11px]">{t.hdr_search}</span>
            <kbd className="hidden sm:inline font-mono text-[9px] text-fg-4 border border-hairline rounded px-1 py-0.5">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => setSavedPanelOpen(true)}
            onPointerEnter={preloadSavedPanel}
            onFocus={preloadSavedPanel}
            className="relative flex items-center justify-center w-9 h-9 rounded-lg text-fg-4 hover:text-fg-2 hover:bg-white/[0.05] transition-colors"
            aria-label={t.hdr_saved}
          >
            <Bookmark size={16} />
            {saved.size > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-violet text-white font-mono text-[9px] flex items-center justify-center">
                {saved.size}
              </span>
            )}
          </button>

          <label className="sm:hidden relative flex items-center h-11 rounded-lg text-fg-3">
            <span className="sr-only">{t.hdr_language}</span>
            <Globe size={15} className="absolute left-2 pointer-events-none" aria-hidden="true" />
            <select
              value={locale}
              onChange={(e) => switchTo(e.target.value as "pt" | "en" | "es")}
              className="appearance-none bg-transparent h-11 pl-7 pr-2 font-mono text-[12px] uppercase text-fg-2 rounded-lg"
            >
              <option value="pt" lang="pt-BR">PT</option>
              <option value="en" lang="en">EN</option>
              <option value="es" lang="es">ES</option>
            </select>
          </label>
          <div className="sintra-runtime-language hidden sm:flex items-center h-9 rounded-lg text-fg-4" role="group" aria-label={t.hdr_language}>
            <Globe size={15} className="mx-1.5" aria-hidden="true" />
            {(["pt", "en", "es"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => l !== locale && switchTo(l)}
                aria-current={l === locale ? "true" : undefined}
                lang={l === "pt" ? "pt-BR" : l}
                aria-label={l === "pt" ? t.hdr_switch_to_pt : l === "en" ? t.hdr_switch_to_en : t.hdr_switch_to_es}
                className={`h-9 px-1.5 font-mono text-[11px] uppercase transition-colors ${l === locale ? "text-fg-1 font-semibold" : "hover:text-fg-2"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      {(paletteOpen || paletteMounted) && <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />}
      {(savedPanelOpen || savedPanelMounted) && <SavedPanel open={savedPanelOpen} onClose={() => setSavedPanelOpen(false)} />}
      <MobileDock />
    </>
  );
}
