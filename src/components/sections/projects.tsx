"use client";

import React, { useState, useEffect, useRef } from "react";
import { portfolioData, Project } from "@/data/portfolio";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GitHubIcon, PlayStoreIcon, AppStoreIcon } from "@/components/icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SectionShell } from "@/components/section-shell";

const isPublicProject = (p: Project) =>
  !!(p.githubUrl || p.liveUrl || p.playStoreUrl || p.appStoreUrl);

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const reduce = useReducedMotion();
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = (project: Project, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    setSelected(project);
  };

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      lastTrigger.current?.focus();
    };
  }, [selected]);

  return (
    <SectionShell
      id="projects"
      index="01"
      label="Selected Work"
      title={
        <>
          성능 병목, 레거시 전환,
          <br className="hidden sm:block" /> 그리고 상용 출시.
        </>
      }
      lead="실무에서 직접 설계하고 개선한 프로젝트입니다. 항목을 누르면 구현 과정과 트러블슈팅을 볼 수 있습니다."
    >
      <ol className="border-t-2 border-ink">
        {portfolioData.projects.map((project, index) => {
          const isLead = index === 0;
          const isPublic = isPublicProject(project);
          const hasLinks = !!(
            project.playStoreUrl ||
            project.appStoreUrl ||
            project.githubUrl ||
            project.liveUrl
          );

          return (
            <motion.li
              key={project.title}
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.4 }}
              className="border-b border-rule"
            >
              <div
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                onClick={(e) => open(project, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open(project, e.currentTarget);
                  }
                }}
                className="group relative -mx-3 grid cursor-pointer grid-cols-[2rem_1fr_auto] gap-x-3 px-3 py-7 transition-colors hover:bg-paper-2/60 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-x-5 md:py-9"
              >
                {/* Accent bar on hover */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
                />

                <span className="pt-1.5 font-mono text-xs tabular-nums text-muted transition-colors group-hover:text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                        isPublic ? "text-accent" : "text-muted"
                      }`}
                    >
                      {isPublic ? "● Public release" : "○ Enterprise"}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-muted">
                      {project.period}
                    </span>
                  </div>

                  <h3
                    className={`font-semibold tracking-[-0.025em] text-ink text-balance transition-colors group-hover:text-accent ${
                      isLead
                        ? "text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15]"
                        : "text-[clamp(1.2rem,2.2vw,1.6rem)] leading-[1.2]"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`mt-3 max-w-[64ch] leading-relaxed text-ink-2 ${
                      isLead ? "text-[15px] md:text-base" : "text-[14px] md:text-[15px]"
                    }`}
                  >
                    {project.description}
                  </p>

                  <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">
                    {project.techStack.join("  /  ")}
                  </p>

                  {hasLinks && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.playStoreUrl && (
                        <StoreLink href={project.playStoreUrl} label="Google Play">
                          <PlayStoreIcon className="h-3.5 w-3.5" />
                        </StoreLink>
                      )}
                      {project.appStoreUrl && (
                        <StoreLink href={project.appStoreUrl} label="App Store">
                          <AppStoreIcon className="h-3.5 w-3.5" />
                        </StoreLink>
                      )}
                      {project.githubUrl && (
                        <StoreLink href={project.githubUrl} label="GitHub">
                          <GitHubIcon className="h-3.5 w-3.5" />
                        </StoreLink>
                      )}
                      {project.liveUrl && (
                        <StoreLink href={project.liveUrl} label="Live">
                          <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                        </StoreLink>
                      )}
                    </div>
                  )}
                </div>

                <span className="flex h-9 w-9 items-center justify-center border border-rule text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  <span className="sr-only">상세 보기</span>
                </span>
              </div>
            </motion.li>
          );
        })}
      </ol>

      {/* Detail drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[2px]"
            onClick={() => setSelected(null)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-drawer-title"
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 flex h-full w-full max-w-[720px] flex-col bg-paper text-ink shadow-[-24px_0_60px_-30px_rgba(0,0,0,0.35)] sm:border-l sm:border-rule"
            >
              <div className="flex items-start justify-between gap-6 border-b border-rule px-6 py-6 sm:px-10">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] tabular-nums text-accent">
                    {selected.period}
                  </span>
                  <h3
                    id="project-drawer-title"
                    className="mt-2 text-[clamp(1.35rem,3vw,1.9rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-balance"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="닫기"
                  className="flex h-9 w-9 flex-none items-center justify-center border border-rule text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="no-scrollbar flex-1 space-y-10 overflow-y-auto px-6 py-8 sm:px-10">
                {(selected.role || selected.contribution) && (
                  <dl className="grid grid-cols-1 border-t-2 border-ink sm:grid-cols-2">
                    {selected.role && (
                      <div className="py-4 sm:pr-6">
                        <dt className="eyebrow">Role</dt>
                        <dd className="mt-2 text-sm font-medium leading-relaxed">{selected.role}</dd>
                      </div>
                    )}
                    {selected.contribution && (
                      <div className="border-t border-rule py-4 sm:border-l sm:border-t-0 sm:pl-6">
                        <dt className="eyebrow">Contribution</dt>
                        <dd className="mt-2 text-sm font-medium leading-relaxed text-accent">
                          {selected.contribution}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}

                <DrawerBlock label="Overview">
                  <p className="whitespace-pre-line text-[15px] leading-[1.8] text-ink-2">
                    {selected.longDescription || selected.description}
                  </p>
                </DrawerBlock>

                {selected.keyAchievements && selected.keyAchievements.length > 0 && (
                  <DrawerBlock label="Key Achievements">
                    <ol className="space-y-3">
                      {selected.keyAchievements.map((a, i) => (
                        <li
                          key={i}
                          className="grid grid-cols-[2rem_1fr] text-[15px] leading-[1.75] text-ink-2"
                        >
                          <span className="pt-[3px] font-mono text-[11px] tabular-nums text-accent">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ol>
                  </DrawerBlock>
                )}

                {selected.challenges && (
                  <DrawerBlock label="Troubleshooting">
                    <p className="border-l-2 border-accent bg-accent-soft py-4 pl-5 pr-4 text-[15px] leading-[1.8] text-ink-2">
                      {selected.challenges}
                    </p>
                  </DrawerBlock>
                )}

                <DrawerBlock label="Stack">
                  <p className="font-mono text-xs leading-relaxed text-muted">
                    {selected.techStack.join("  /  ")}
                  </p>
                </DrawerBlock>
              </div>

              {(selected.playStoreUrl ||
                selected.appStoreUrl ||
                selected.githubUrl ||
                selected.liveUrl) && (
                <div className="flex flex-wrap gap-2 border-t border-rule px-6 py-5 sm:px-10">
                  {selected.playStoreUrl && (
                    <DrawerLink href={selected.playStoreUrl} primary>
                      <PlayStoreIcon className="h-4 w-4" /> Google Play
                    </DrawerLink>
                  )}
                  {selected.appStoreUrl && (
                    <DrawerLink href={selected.appStoreUrl} primary>
                      <AppStoreIcon className="h-4 w-4" /> App Store
                    </DrawerLink>
                  )}
                  {selected.githubUrl && (
                    <DrawerLink href={selected.githubUrl}>
                      <GitHubIcon className="h-4 w-4" /> GitHub
                    </DrawerLink>
                  )}
                  {selected.liveUrl && (
                    <DrawerLink href={selected.liveUrl}>
                      <ExternalLink className="h-4 w-4" strokeWidth={2} /> Live Demo
                    </DrawerLink>
                  )}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}

function StoreLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="relative z-10 inline-flex h-7 items-center gap-1.5 border border-rule bg-paper px-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-2 transition-colors hover:border-ink hover:text-ink"
    >
      {children}
      {label}
    </a>
  );
}

function DrawerBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="eyebrow mb-4">{label}</h4>
      {children}
    </section>
  );
}

function DrawerLink({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-10 items-center gap-2 px-4 text-sm font-semibold transition-colors ${
        primary
          ? "bg-ink text-paper hover:bg-accent hover:text-accent-ink"
          : "border border-rule text-ink hover:border-ink"
      }`}
    >
      {children}
    </a>
  );
}
