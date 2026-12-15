import type { Metadata } from "next";
import WeeklyArchiveClient from "./WeeklyArchiveClient";
import { EDITION_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Weekly AI Digest Archive — Praça IA",
  description: "Every past Praça IA weekly digest: the top AI stories, model releases, guides and prompts of each week.",
  alternates: { canonical: `${EDITION_URL}/weekly/archive/` },
};

export default function WeeklyArchivePage() {
  return <WeeklyArchiveClient />;
}
