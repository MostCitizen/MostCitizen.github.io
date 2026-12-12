"use client";

import React, { useState, useEffect } from "react";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { id: "projects", index: "01", name: "Projects" },
  { id: "experience", index: "02", name: "Experience" },
  { id: "skills", index: "03", name: "Skills" },
  { id: "contact", index: "04", name: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // The last section is too short to cross the observer band — mark it active at page bottom.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) setActiveId(navLinks[navLinks.length - 1].id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.2] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 sm:px-8 transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex h-14 max-w-[1200px] items-center justify-between border-b transition-colors duration-300 ${
          scrolled ? "border-rule" : "border-transparent"
        }`}
      >
        <a href="#" className="flex items-baseline gap-2 text-ink">
          <span className="text-[15px] font-bold tracking-tight">이호윤</span>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Software Engineer
          </span>
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`group inline-flex items-baseline gap-1.5 text-[13px] font-medium transition-colors ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] tabular-nums transition-colors ${
                        isActive ? "text-accent" : "text-muted/70"
                      }`}
                    >
                      {link.index}
                    </span>
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/LeeHoYoon_Portfolio.pdf"
              download="LeeHoYoon_Portfolio.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center border border-ink bg-ink px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent hover:border-accent hover:text-accent-ink"
            >
              Résumé PDF
            </a>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
