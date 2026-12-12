"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease },
        };

  return (
    <section id="main-content" className="px-5 sm:px-8 pt-28 md:pt-36 pb-16 md:pb-20">
      <div className="mx-auto max-w-[1200px]">
        {/* Meta line */}
        <motion.div
          {...fade(0)}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-4"
        >
          <span className="eyebrow">Portfolio — 2026</span>
          <span className="eyebrow">C# · .NET · WPF · Flutter · Node.js</span>
        </motion.div>

        {/* Headline */}
        <div className="grid grid-cols-1 gap-y-10 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-x-8">
          <motion.div {...fade(0.05)} className="lg:col-span-8">
            <h1 className="text-ink">
              <span className="block text-[clamp(4.5rem,15vw,11rem)] font-bold leading-[0.9] tracking-[-0.05em]">
                {portfolioData.name}
                <span className="text-accent">.</span>
              </span>
              <span className="mt-6 block font-display text-[clamp(1.6rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink-2">
                Efficient code &amp;
                <br />
                scalable systems.
              </span>
            </h1>
          </motion.div>

          <motion.div
            {...fade(0.12)}
            className="lg:col-span-4 flex flex-col justify-end gap-8"
          >
            <p className="max-w-[44ch] text-[15px] md:text-base leading-[1.75] text-ink-2 whitespace-pre-line">
              {portfolioData.about}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                프로젝트 보기
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
              <a
                href={`mailto:${portfolioData.email}`}
                className="group inline-flex items-center gap-1 text-sm font-semibold text-ink"
              >
                <span className="link-underline">연락하기</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Impact strip — spec-sheet style */}
        <motion.dl
          {...fade(0.2)}
          aria-label="주요 성과"
          className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 border-t-2 border-ink"
        >
          {portfolioData.highlights.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col gap-3 py-6 pr-4 ${
                i % 2 === 1 ? "pl-4 border-l border-rule" : ""
              } ${i >= 2 ? "border-t border-rule lg:border-t-0" : ""} ${
                i === 2 ? "lg:pl-4 lg:border-l" : ""
              }`}
            >
              <dt className="order-2 text-[13px] leading-snug text-muted">{item.label}</dt>
              <dd className="order-1 flex items-baseline gap-2">
                <span className="font-mono text-[10px] text-accent">
                  {String.fromCharCode(97 + i)}.
                </span>
                <span className="font-display text-[clamp(1.15rem,2.4vw,1.75rem)] font-semibold tracking-[-0.02em] text-ink whitespace-nowrap tabular-nums">
                  {item.value}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
