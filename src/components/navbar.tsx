"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, useScroll, useSpring } from "framer-motion";

const navLinks = [
  { id: "skills", name: "Skills" },
  { id: "projects", name: "Projects" },
  { id: "contact", name: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [onDark, setOnDark] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    // Sections stack (hero and skills are pinned, later ones slide over them),
    // so "current" = the LAST section in DOM order whose top has reached the line.
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));

      const probe = 28; // navbar middle
      const under = sections.filter((s) => s.getBoundingClientRect().top <= probe).pop();
      setOnDark(under?.dataset.tone === "ink");

      const line = window.innerHeight * 0.35;
      const current = navLinks
        .map((l) => document.getElementById(l.id))
        .filter((el): el is HTMLElement => !!el && el.getBoundingClientRect().top <= line)
        .pop();
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActiveId(atBottom ? navLinks[navLinks.length - 1].id : current?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 sm:px-8 transition-[background-color,box-shadow] duration-300 ${
        onDark ? "vars-ink" : ""
      } ${scrolled ? "bg-paper/85 backdrop-blur-md" : "bg-transparent"}`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6"
      >
        {/* Name as a plain label — intentionally not a link */}
        <span className="text-[15px] font-bold tracking-tight text-ink">{portfolioData.name}</span>

        <div className="flex items-center gap-5 sm:gap-6">
        <ul className="flex items-center gap-4 sm:gap-7">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative text-[13px] font-medium transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.name}
                  <span
                    aria-hidden
                    className={`absolute -bottom-1.5 left-0 h-[2px] w-full origin-left bg-accent transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="/LeeHoYoon_Portfolio.pdf"
          download="LeeHoYoon_Portfolio.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center rounded-full bg-ink px-4 text-[12px] font-semibold text-paper transition-colors hover:bg-accent hover:text-accent-ink"
        >
          PDF
        </a>
        </div>
      </nav>

      {/* Reading progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
      />
    </header>
  );
}
