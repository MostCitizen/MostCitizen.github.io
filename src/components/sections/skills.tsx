"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import { ExpandPanel } from "@/components/section-shell";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Skills — sized to fit one desktop screen:
 * left column = intro + impact numbers, right column = toolkit bento.
 * On small screens it stacks and scrolls normally.
 */
export function Skills() {
  const reduce = useReducedMotion();
  const categories = Array.from(new Set(portfolioData.skills.map((s) => s.category)));

  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "0px 0px -40px 0px" },
          transition: { duration: 0.6, delay: i * 0.06, ease },
        };

  return (
    <ExpandPanel id="skills" tone="ink" behind="paper">
      <div className="mx-auto flex max-w-[1200px] items-center py-24 lg:min-h-[100svh] lg:pb-14 lg:pt-20">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {/* Left: intro + proof */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:gap-[clamp(2rem,5vh,4rem)]">
            <div>
              <motion.p {...rise(0)} className="eyebrow mb-5 flex items-center gap-3">
                <span aria-hidden className="h-[2px] w-6 bg-accent" />
                Skills
              </motion.p>
              <motion.div
                className="overflow-hidden pb-[0.1em]"
                initial={reduce ? false : "hidden"}
                whileInView="shown"
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              >
                <motion.h2
                  variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
                  transition={{ duration: 0.9, delay: 0.05, ease }}
                  className="font-display text-[clamp(2.125rem,min(3.5vw,6vh),3.125rem)] font-bold leading-[1.12] tracking-[-0.045em] text-ink text-balance"
                >
                  <span className="font-normal text-muted">설계부터 최적화,</span>
                  <br />
                  출시까지 써 온 도구들.
                </motion.h2>
              </motion.div>
              <motion.p
                {...rise(2)}
                className="mt-5 max-w-[46ch] whitespace-pre-line text-[14px] leading-[1.75] text-muted md:text-[15px] lg:text-[clamp(15px,1.75vh,17px)]"
              >
                {portfolioData.about}
              </motion.p>
            </div>

            {/* One loud number, the rest quiet */}
            <dl className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-3">
              {portfolioData.highlights.map((item, i) => {
                const isLead = i === 0;
                return (
                  <motion.div
                    key={item.label}
                    {...rise(i + 3)}
                    className={
                      isLead
                        ? "mb-2 flex flex-col gap-3 sm:col-span-3"
                        : "flex items-baseline justify-between gap-4 sm:flex-col sm:items-start sm:justify-start sm:gap-2"
                    }
                  >
                    <dd
                      className={`order-1 whitespace-nowrap font-display leading-none text-ink ${
                        isLead
                          ? "text-[clamp(3.25rem,min(5.6vw,10vh),5rem)] font-bold tracking-[-0.06em]"
                          : "text-[clamp(1.0625rem,1.55vw,1.375rem)] font-semibold tracking-[-0.03em]"
                      }`}
                    >
                      {item.value}
                    </dd>
                    <dt
                      className={`order-2 leading-snug ${
                        isLead ? "text-[15px] font-medium text-ink-2" : "text-[12px] text-muted"
                      }`}
                    >
                      {item.label}
                    </dt>
                  </motion.div>
                );
              })}
            </dl>
          </div>

          {/* Right: toolkit bento — Backend full width, then 2 × 2 */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 lg:content-center lg:gap-[clamp(0.75rem,1.6vh,1.25rem)]">
            {categories.map((category, i) => {
              const items = portfolioData.skills.filter((s) => s.category === category);
              return (
                <motion.div
                  key={category}
                  {...rise(i + 1)}
                  className={`group rounded-2xl bg-card p-5 lg:p-[clamp(1.25rem,3vh,2.25rem)] transition-colors duration-300 hover:bg-paper-2 ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <h3 className="mb-3 text-[17px] font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent lg:mb-[clamp(0.75rem,1.8vh,1.25rem)] lg:text-[clamp(17px,2.1vh,21px)]">
                    {category}
                  </h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-full bg-paper px-3 py-1 text-[13px] text-ink-2 lg:px-[clamp(0.75rem,1.4vh,1rem)] lg:py-[clamp(0.25rem,0.7vh,0.5rem)] lg:text-[clamp(13px,1.5vh,15px)]"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </ExpandPanel>
  );
}
