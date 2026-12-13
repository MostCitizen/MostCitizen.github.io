"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ExpandPanel } from "@/components/section-shell";

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const reduce = useReducedMotion();
  const reveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "0px 0px -60px 0px" },
          transition: { duration: 0.7, delay, ease },
        };

  const links = [
    portfolioData.phone && {
      label: portfolioData.phone,
      href: `tel:${portfolioData.phone}`,
      external: false,
    },
    { label: "GitHub", href: portfolioData.github, external: true },
    { label: "Resume PDF", href: "/LeeHoYoon_Portfolio.pdf", external: true },
  ].filter(Boolean) as { label: string; href: string; external: boolean }[];

  return (
    <ExpandPanel id="contact" tone="accent" behind="sand">
      <div className="mx-auto max-w-[1200px] pb-16 pt-24 md:pb-20 md:pt-36">
        <motion.p {...reveal(0)} className="eyebrow mb-6 flex items-center gap-3">
          <span aria-hidden className="h-[2px] w-6 bg-ink" />
          Contact
        </motion.p>

        <motion.h2
          {...reveal(0.08)}
          className="font-display text-[clamp(2.125rem,7.4vw,6.25rem)] font-bold leading-[1.06] tracking-[-0.05em] text-ink text-balance"
        >
          <span className="font-normal text-muted">함께 만들 일이 있다면,</span>
          <br />
          편하게 연락 주세요.
        </motion.h2>
        <motion.p
          {...reveal(0.14)}
          className="mt-6 text-[15px] leading-relaxed text-ink-2 md:text-lg"
        >
          채용 제안이나 기술 협업에 열려 있습니다.
        </motion.p>

        <motion.a
          {...reveal(0.2)}
          href={`mailto:${portfolioData.email}`}
          className="group mt-14 inline-flex max-w-full items-center gap-4 md:mt-20 md:gap-6"
        >
          <span className="link-underline min-w-0 break-all font-display text-[clamp(1.25rem,3vw,2.25rem)] font-medium tracking-[-0.025em] text-ink">
            {portfolioData.email}
          </span>
          <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white text-[#c2410c] transition-transform duration-300 group-hover:rotate-45 md:h-14 md:w-14">
            <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2} />
          </span>
        </motion.a>

        <motion.ul {...reveal(0.26)} className="mt-10 flex flex-wrap gap-2.5">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white/15 px-5 text-sm font-medium text-ink tabular-nums transition-colors hover:bg-white hover:text-[#c2410c]"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </ExpandPanel>
  );
}
