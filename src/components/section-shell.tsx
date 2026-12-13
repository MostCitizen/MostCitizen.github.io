"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export type SectionTone = "paper" | "sand" | "ink" | "accent";

const ease = [0.22, 1, 0.36, 1] as const;

interface SectionShellProps {
  id: string;
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: SectionTone;
  /** "stack": label, title, lead stacked. "split": title left, lead right on wide screens. */
  layout?: "stack" | "split";
  /**
   * Scroll-linked entrance: the section starts as an inset rounded panel and
   * grows to full bleed as it scrolls in. `behind` is the tone shown around it.
   */
  expand?: { behind: SectionTone };
  children: React.ReactNode;
}

/**
 * Wraps a section in the scroll-linked "grow to full bleed" panel.
 * Shared by SectionShell and Contact.
 */
export function ExpandPanel({
  id,
  tone,
  behind,
  children,
}: {
  id: string;
  tone: SectionTone;
  behind?: SectionTone;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 40%"] });
  const active = !!behind && !reduce;
  const scale = useTransform(scrollYProgress, [0, 1], [active ? 0.9 : 1, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [active ? 48 : 0, 0]);

  return (
    <section
      id={id}
      ref={ref}
      data-tone={tone}
      className={behind ? `tone-${behind}` : `tone-${tone}`}
    >
      <motion.div
        style={active ? { scale, borderRadius: radius } : undefined}
        className={`tone-${tone} origin-top overflow-hidden px-5 sm:px-8`}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionShell({
  id,
  label,
  title,
  lead,
  tone = "paper",
  layout = "stack",
  expand,
  children,
}: SectionShellProps) {
  const reduce = useReducedMotion();
  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "0px 0px -80px 0px" },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <ExpandPanel id={id} tone={tone} behind={expand?.behind}>
      <div className="mx-auto max-w-[1200px] py-24 md:py-36">
        <header
          className={`mb-14 md:mb-20 ${
            layout === "split" ? "grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10" : ""
          }`}
        >
          <div className={layout === "split" ? "lg:col-span-7" : ""}>
            <motion.p {...fadeUp(0)} className="eyebrow mb-6 flex items-center gap-3">
              <motion.span
                aria-hidden
                className="h-[2px] w-6 origin-left bg-accent"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease }}
              />
              {label}
            </motion.p>
            {/* Headline slides up from behind a mask. The (visible) mask box observes
                the viewport; the fully clipped h2 would never report as in view. */}
            <motion.div
              className="overflow-hidden pb-[0.1em]"
              initial={reduce ? false : "hidden"}
              whileInView="shown"
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            >
              <motion.h2
                variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
                transition={{ duration: 0.9, delay: 0.05, ease }}
                className="font-display text-[clamp(2.125rem,6vw,4.75rem)] font-bold leading-[1.08] tracking-[-0.045em] text-ink text-balance"
              >
                {title}
              </motion.h2>
            </motion.div>
          </div>
          {lead && (
            <motion.p
              {...fadeUp(0.2)}
              className={`max-w-[56ch] whitespace-pre-line text-[15px] leading-[1.8] text-muted md:text-[17px] ${
                layout === "split" ? "lg:col-span-5" : "mt-6"
              }`}
            >
              {lead}
            </motion.p>
          )}
        </header>
        {children}
      </div>
    </ExpandPanel>
  );
}
