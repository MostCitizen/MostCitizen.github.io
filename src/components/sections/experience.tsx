"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import { SectionShell } from "@/components/section-shell";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <SectionShell
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          의료 CRM/EMR 실무 <span className="whitespace-nowrap">2년 10개월,</span>
          <br className="hidden sm:block" /> 그리고 상용 앱 출시.
        </>
      }
      lead="정규직·프리랜서로 의료 솔루션의 성능과 구조를 개선했고, 지금은 모바일·백엔드 서비스를 직접 운영하고 있습니다."
    >
      <ol className="border-t-2 border-ink">
        {portfolioData.experiences.map((exp, index) => {
          const isCurrent = /present/i.test(exp.period);
          return (
            <motion.li
              key={`${exp.company}-${exp.period}`}
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-y-4 border-b border-rule py-8 md:grid-cols-[13rem_1fr] md:gap-x-10 md:py-12"
            >
              <div className="flex items-baseline gap-3 md:flex-col md:gap-2">
                <span className="font-mono text-sm tabular-nums text-ink">{exp.period}</span>
                {isCurrent && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    Now
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-[15px] text-muted">{exp.company}</p>
                <h3 className="mt-1.5 text-[clamp(1.35rem,2.6vw,1.9rem)] font-semibold leading-snug tracking-[-0.02em] text-ink text-balance">
                  {exp.role}
                </h3>

                <ul className="mt-6 max-w-[72ch] space-y-3">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[1.5rem_1fr] text-[15px] md:text-[17px] leading-[1.75] text-ink-2"
                    >
                      <span aria-hidden className="text-muted">
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <span className="sr-only">{index + 1}번째 경력</span>
            </motion.li>
          );
        })}
      </ol>
    </SectionShell>
  );
}
