import type { Metadata } from "next";
import NotFoundContent from "./NotFoundContent";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";

export const metadata: Metadata = {
  title: "Page not found — Praça IA",
  robots: { index: false, follow: true },
};


export default function NotFound() {
  return (
    <>
      <Header total={USE_CASES_COUNT} />
      <main id="main-content" className="min-h-screen bg-abyss text-fg-1 pt-16">
        <div aria-hidden className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-32 left-1/3 w-[500px] h-[500px] rounded-full opacity-[0.06]"
            style={{ background: "radial-gradient(circle, #9F8CFF, transparent 70%)" }} />
        </div>

        <NotFoundContent />
      </main>
      <Footer />
    </>
  );
}
