import React from "react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="px-5 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 border-t border-rule py-8 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
        </span>
        <a href="#" className="eyebrow link-underline self-start hover:text-ink sm:self-auto">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
