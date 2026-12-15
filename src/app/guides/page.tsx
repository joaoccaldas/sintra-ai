import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuidesClient from "./GuidesClient";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";
import { EDITION_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Guides & Playbooks — Praça IA",
  description: "Practical guides on building with AI: agents, RAG pipelines, model selection, fine-tuning, and cost optimization.",
  openGraph: {
    title: "AI Guides & Playbooks — Praça IA",
    description: "Practical how-to guides for AI practitioners.",
  },
  alternates: { canonical: `${EDITION_URL}/guides/` },
};

export default function GuidesRoute() {
  return (
    <>
      <Header total={USE_CASES_COUNT} />
      <main id="main-content" className="pt-16">
        <GuidesClient />
      </main>
      <Footer />
    </>
  );
}
