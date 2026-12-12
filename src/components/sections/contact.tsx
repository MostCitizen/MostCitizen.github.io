import React from "react";
import { portfolioData } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
  const rows = [
    portfolioData.phone && {
      label: "Phone",
      value: portfolioData.phone,
      href: `tel:${portfolioData.phone}`,
      external: false,
    },
    {
      label: "GitHub",
      value: portfolioData.github.replace(/^https?:\/\//, ""),
      href: portfolioData.github,
      external: true,
    },
    {
      label: "Résumé",
      value: "LeeHoYoon_Portfolio.pdf",
      href: "/LeeHoYoon_Portfolio.pdf",
      external: true,
    },
  ].filter(Boolean) as { label: string; value: string; href: string; external: boolean }[];

  return (
    <section id="contact" className="px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px] border-t border-rule py-20 md:py-28">
        <div className="mb-6 flex items-baseline gap-3">
          <span className="font-mono text-[11px] tabular-nums text-accent">04</span>
          <span className="eyebrow">Contact</span>
        </div>

        <h2 className="max-w-[18ch] font-display text-[clamp(2.25rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink text-balance">
          함께 만들 일이 있다면,
          <br />
          <span className="text-muted">편하게 연락 주세요.</span>
        </h2>
        <p className="mt-6 text-[15px] md:text-base leading-relaxed text-ink-2">
          채용 제안이나 기술 협업에 열려 있습니다.
        </p>

        <a
          href={`mailto:${portfolioData.email}`}
          className="group mt-12 md:mt-16 flex items-center justify-between gap-4 border-y-2 border-ink py-6 md:py-8 transition-colors hover:text-accent"
        >
          <span className="min-w-0 break-all font-display text-[clamp(1.25rem,4.2vw,3rem)] font-semibold tracking-[-0.03em]">
            {portfolioData.email}
          </span>
          <span className="flex h-12 w-12 flex-none items-center justify-center bg-ink text-paper transition-colors group-hover:bg-accent group-hover:text-accent-ink md:h-16 md:w-16">
            <ArrowUpRight
              className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:h-6 md:w-6"
              strokeWidth={2}
            />
          </span>
        </a>

        <ul className="grid grid-cols-1 sm:grid-cols-3">
          {rows.map((row, i) => (
            <li
              key={row.label}
              className={`border-b border-rule sm:border-b-0 ${i > 0 ? "sm:border-l sm:pl-6" : ""}`}
            >
              <a
                href={row.href}
                {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between gap-3 py-5"
              >
                <span>
                  <span className="eyebrow block">{row.label}</span>
                  <span className="mt-1.5 block text-[15px] font-medium text-ink tabular-nums transition-colors group-hover:text-accent">
                    {row.value}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 flex-none text-muted transition-colors group-hover:text-accent"
                  strokeWidth={2}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
