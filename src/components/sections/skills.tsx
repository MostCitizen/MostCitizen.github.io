"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import { SectionShell } from "@/components/section-shell";

export function Skills() {
  const reduce = useReducedMotion();
  const categories = Array.from(new Set(portfolioData.skills.map((s) => s.category)));

  return (
    <SectionShell
      id="skills"
      index="03"
      label="Toolkit"
      title="설계부터 최적화, 출시까지 써 온 도구들."
      lead="실무에서 직접 설계·최적화·운영에 적용한 기술만 담았습니다."
    >
      <dl className="border-t-2 border-ink">
        {categories.map((category) => {
          const items = portfolioData.skills.filter((s) => s.category === category);
          return (
            <motion.div
              key={category}
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-y-3 border-b border-rule py-6 md:grid-cols-[11rem_1fr] md:gap-x-8 md:py-7"
            >
              <dt className="eyebrow pt-1.5">{category}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-1 gap-y-2 text-[clamp(1.05rem,1.8vw,1.3rem)] font-medium tracking-[-0.015em] text-ink">
                {items.map((skill, i) => (
                  <span key={skill.name} className="inline-flex items-baseline">
                    <span className="transition-colors hover:text-accent">{skill.name}</span>
                    {i < items.length - 1 && (
                      <span aria-hidden className="mx-2.5 text-rule">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </dd>
            </motion.div>
          );
        })}
      </dl>
    </SectionShell>
  );
}
