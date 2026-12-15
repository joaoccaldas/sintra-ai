"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import Header from "@/components/Header";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";
import { ERAS, MILESTONES } from "@/lib/timelineData";

// The interactive timeline is a ~127kB Three.js scene built for desktop
// pointer/scroll interaction. Loading it for every mobile visitor wastes
// bandwidth and parse time on a feature they can't meaningfully use, so it's
// code-split and gated behind a viewport check; mobile gets a static list.
const AIHistoryTimeline = dynamic(() => import("@/components/AIHistoryTimeline"), {
  ssr: false,
});

/** True only in a desktop browser. The server (and so the exported HTML)
 * always gets the static list, so the page has real content without JS. */
function useInteractiveTimeline() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(max-width: 767px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => !window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

function MobileHistoryList() {
  return (
    <div className="px-6 pt-24 pb-16 max-w-2xl mx-auto">
      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-4 mb-6">
        {ERAS.length} eras · {MILESTONES.length} milestones
      </p>
      <h1 className="font-serif text-[clamp(34px,8vw,52px)] leading-[1.05] text-fg-1 mb-8">History of artificial intelligence</h1>
      {ERAS.map((era) => (
        <section key={era.id} className="mb-10">
          <h2 className="text-fg-1 font-semibold text-lg mb-1 flex items-center gap-2">
            <span>{era.icon}</span> {era.label}
          </h2>
          <p className="text-fg-4 text-sm mb-4">{era.years}</p>
          <ul className="space-y-4">
            {MILESTONES.filter((m) => m.era === era.id).map((m) => (
              <li key={m.id} className="border-l-2 border-hairline pl-4">
                <p className="text-fg-1 font-medium">
                  <span className="mr-1">{m.emoji}</span>
                  {m.title} <span className="text-fg-4 font-normal">— {m.year}</span>
                </p>
                <p className="text-fg-3 text-sm mt-1">{m.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function AIHistoryPage() {
  const interactive = useInteractiveTimeline();

  return (
    <>
      <Header total={USE_CASES_COUNT} />
      <main
        id="main-content"
        className="w-full overflow-hidden"
        style={interactive ? { height: "100dvh" } : undefined}
      >
        {interactive ? <AIHistoryTimeline /> : <MobileHistoryList />}
      </main>
    </>
  );
}
