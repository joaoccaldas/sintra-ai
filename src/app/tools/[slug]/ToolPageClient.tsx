"use client";

import { ExternalLink } from "lucide-react";
import type { AITool } from "@/lib/toolsData";

export default function ToolPageClient({ tool, openLabel }: { tool: Pick<AITool, "url" | "name">; openLabel: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        <ExternalLink size={14} /> {openLabel} {tool.name}
      </a>
    </div>
  );
}
