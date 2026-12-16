import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuidesClient from "./GuidesClient";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";
import { EDITION_URL } from "@/lib/constants";
import { GUIDE_COPY } from "@/lib/guidesI18n";

export const metadata: Metadata = {
  title: GUIDE_COPY.listTitle,
  description: GUIDE_COPY.listDescription,
  openGraph: {
    title: GUIDE_COPY.listTitle,
    description: GUIDE_COPY.listDescription,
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
