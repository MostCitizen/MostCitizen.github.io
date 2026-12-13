"use client";

import React, { useRef } from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** One line of text that slides up from behind a mask. */
function RevealLine({
  children,
  delay,
  reduce,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  const nameChars = Array.from(portfolioData.name);

  return (
    <section
      id="main-content"
      ref={ref}
      className="tone-paper relative flex min-h-[100svh] items-center overflow-hidden px-5 sm:px-8"
    >
      {/* Ambient drifting color fields */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] top-[8%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(194,65,12,0.16),transparent_62%)] blur-2xl animate-drift" />
        <div className="absolute -left-[15%] bottom-[-20%] h-[45vmax] w-[45vmax] rounded-full bg-[radial-gradient(circle,rgba(23,22,15,0.08),transparent_65%)] blur-2xl animate-drift [animation-delay:-9s]" />
      </div>

      <motion.div style={{ y, opacity }} className="relative mx-auto w-full max-w-[1200px]">
        <motion.p
          className="eyebrow mb-6 md:mb-8"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Software Engineer
        </motion.p>

        <h1 className="text-ink">
          <span className="flex overflow-hidden pb-[0.06em] text-[clamp(5rem,19vw,15rem)] font-extrabold leading-[0.88] tracking-[-0.06em]">
            {nameChars.map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.15 + i * 0.08, ease }}
              >
                {ch}
              </motion.span>
            ))}
            <motion.span
              className="inline-block text-accent"
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 + nameChars.length * 0.08 + 0.2, ease }}
            >
              .
            </motion.span>
          </span>

          <span className="mt-6 block font-display text-[clamp(1.375rem,2.6vw,2.125rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink md:mt-8">
            <RevealLine delay={0.55} reduce={reduce} className="font-normal text-muted">
              Efficient code &amp;
            </RevealLine>
            <RevealLine delay={0.65} reduce={reduce}>
              scalable systems.
            </RevealLine>
          </span>
        </h1>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#skills"
        aria-label="아래로 스크롤"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-ink"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-rule">
          <span className="absolute inset-0 bg-ink animate-scroll-cue" />
        </span>
      </motion.a>

      {/* Status meta — balances the empty right side on wide screens */}
      <motion.dl
        aria-label="현재 상태"
        className="pointer-events-none absolute inset-x-0 bottom-10 hidden px-5 sm:px-8 lg:block"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1, ease }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-end gap-2 text-right font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <div className="flex items-center gap-2">
            <dt className="sr-only">Stack</dt>
            <dd>C# / .NET · Flutter · Node.js</dd>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <dt className="sr-only">Status</dt>
            <dd className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Open to work
            </dd>
          </div>
        </div>
      </motion.dl>
    </section>
  );
}
