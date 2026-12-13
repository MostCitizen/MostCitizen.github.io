"use client";

import React, { useState, useEffect, useRef } from "react";
import { portfolioData, Project } from "@/data/portfolio";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GitHubIcon, PlayStoreIcon, AppStoreIcon } from "@/components/icons";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SectionShell } from "@/components/section-shell";

const ease = [0.22, 1, 0.36, 1] as const;

/** Keep "예약·회원관리" together: no line break on either side of a middle dot. */
const noBreakDots = (text: string) => text.replace(/·/g, "\u2060·\u2060");

const isPublicProject = (p: Project) =>
  !!(p.githubUrl || p.liveUrl || p.playStoreUrl || p.appStoreUrl);

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  // The card that "flew" to the left; hidden in the grid until it flies back.
  const [flying, setFlying] = useState<Flight | null>(null);
  const reduce = useReducedMotion();
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = (project: Project, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    const rect = trigger.getBoundingClientRect();
    // Only when there is room left of the drawer for the card to sit in.
    const room = window.innerWidth - DRAWER_W - FLIGHT_GAP * 2;
    if (!reduce && room >= 320) {
      setFlying({
        title: project.title,
        rect,
        lead: project === portfolioData.projects[0],
      });
    }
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

  // The card is invisible (unfocusable) while its copy flies back; refocus once it shows again.
  useEffect(() => {
    if (!flying && !selected) lastTrigger.current?.focus();
  }, [flying]); // eslint-disable-line react-hooks/exhaustive-deps

  const projects = portfolioData.projects;

  return (
    <SectionShell
      id="projects"
      tone="sand"
      label="Selected Work"
      title={
        <>
          <span className="font-normal text-muted">성능 병목, 레거시 전환,</span>
          <br className="hidden sm:block" /> 그리고 상용 출시.
        </>
      }
      lead="실무에서 직접 설계하고 개선한 프로젝트입니다. 항목을 누르면 구현 과정과 트러블슈팅을 볼 수 있습니다."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {projects.map((project, index) => {
          const isLead = index === 0;
          const isLastOdd =
            index === projects.length - 1 && (projects.length - 1) % 2 === 1;
          return (
            <motion.article
              key={project.title}
              initial={reduce ? false : { opacity: 0, y: 64, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease }}
              className={`flex ${isLead || isLastOdd ? "md:col-span-2" : ""}`}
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
                className={`${cardBase(isLead)} group cursor-pointer transition-[translate,box-shadow,background-color] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(23,22,15,0.35)] ${
                  flying?.title === project.title ? "invisible" : ""
                }`}
              >
                <CardContent project={project} isLead={isLead} />
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Detail drawer (+ the clicked card flying to the left of it) */}
      <AnimatePresence onExitComplete={() => setFlying(null)}>
        {selected && flying && (
          <FlyingCard key="flying" flight={flying} project={selected} />
        )}
        {selected && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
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
              transition={{ duration: 0.5, ease }}
              onClick={(e) => e.stopPropagation()}
              className="tone-paper absolute right-0 top-0 flex h-full w-full max-w-[720px] flex-col shadow-[-24px_0_60px_-30px_rgba(0,0,0,0.35)]"
            >
              <div className="flex items-start justify-between gap-6 px-6 pb-6 pt-8 sm:px-10">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] tabular-nums text-accent">
                    {selected.period}
                  </span>
                  <h3
                    id="project-drawer-title"
                    className="mt-2 text-[clamp(1.625rem,3.2vw,2.375rem)] font-bold leading-[1.18] tracking-[-0.04em] text-balance"
                  >
                    {noBreakDots(selected.title)}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="닫기"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-paper-2 text-ink-2 transition-colors hover:bg-ink hover:text-paper"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="no-scrollbar flex-1 space-y-12 overflow-y-auto px-6 pb-10 sm:px-10">
                {(selected.role || selected.contribution) && (
                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selected.role && (
                      <div className="rounded-2xl bg-paper-2 p-5">
                        <dt className="eyebrow">Role</dt>
                        <dd className="mt-2 text-[15px] font-semibold leading-relaxed">
                          {selected.role}
                        </dd>
                      </div>
                    )}
                    {selected.contribution && (
                      <div className="rounded-2xl bg-accent-soft p-5">
                        <dt className="eyebrow">Contribution</dt>
                        <dd className="mt-2 text-[15px] font-semibold leading-relaxed text-accent">
                          {selected.contribution}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}

                <DrawerBlock label="Overview">
                  <p className="whitespace-pre-line text-[17px] leading-[1.75] tracking-[-0.01em] text-ink">
                    {selected.longDescription || selected.description}
                  </p>
                </DrawerBlock>

                {selected.keyAchievements &&
                  selected.keyAchievements.length > 0 && (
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
                    <p className="rounded-2xl bg-paper-2 p-5 text-[15px] leading-[1.8] text-ink-2">
                      {selected.challenges}
                    </p>
                  </DrawerBlock>
                )}

                <DrawerBlock label="Stack">
                  <ul className="flex flex-wrap gap-2">
                    {selected.techStack.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-paper-2 px-3 py-1 font-mono text-[11px] text-ink-2"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </DrawerBlock>
              </div>

              {(selected.playStoreUrl ||
                selected.appStoreUrl ||
                selected.githubUrl ||
                selected.liveUrl) && (
                <div className="flex flex-wrap gap-2 bg-paper-2 px-6 py-5 sm:px-10">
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
                      <ExternalLink className="h-4 w-4" strokeWidth={2} /> Live
                      Demo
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

const DRAWER_W = 720;
const FLIGHT_GAP = 48;

type Flight = { title: string; rect: DOMRect; lead: boolean };

const cardBase = (isLead: boolean) =>
  `relative flex w-full flex-1 flex-col overflow-hidden rounded-3xl p-7 md:p-10 ${
    isLead ? "bg-ink text-paper" : "bg-card"
  }`;

/**
 * A copy of the clicked card that starts exactly over it, then moves and shrinks
 * into the free space left of the drawer. Exit plays the reverse, so the card
 * looks like it returns to its slot in the grid. Transform-only (no reflow).
 */
function FlyingCard({ flight, project }: { flight: Flight; project: Project }) {
  const { rect } = flight;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const slotW = vw - DRAWER_W - FLIGHT_GAP * 2;
  const slotH = vh - FLIGHT_GAP * 2;
  const scale = Math.min(1, slotW / rect.width, slotH / rect.height);
  const x = FLIGHT_GAP + (slotW - rect.width * scale) / 2 - rect.left;
  const y = (vh - rect.height * scale) / 2 - rect.top;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[61] flex origin-top-left"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      }}
      initial={{ x: 0, y: 0, scale: 1, rotate: 0 }}
      animate={{ x, y, scale, rotate: -1.5 }}
      exit={{ x: 0, y: 0, scale: 1, rotate: 0 }}
      transition={{ duration: 0.6, ease }}
    >
      <div
        className={`${cardBase(flight.lead)} shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]`}
      >
        <CardContent project={project} isLead={flight.lead} />
      </div>
    </motion.div>
  );
}

function CardContent({
  project,
  isLead,
}: {
  project: Project;
  isLead: boolean;
}) {
  const isPublic = isPublicProject(project);
  const hasLinks = !!(
    project.playStoreUrl ||
    project.appStoreUrl ||
    project.githubUrl ||
    project.liveUrl
  );
  return (
    <>
      <div className="mb-8 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
              isPublic
                ? "bg-accent text-accent-ink"
                : isLead
                  ? "bg-white/10 text-paper"
                  : "bg-paper-2 text-ink-2"
            }`}
          >
            {isPublic ? "Public release" : "Enterprise"}
          </span>
          <span
            className={`font-mono text-[11px] tabular-nums ${
              isLead ? "text-paper/60" : "text-muted"
            }`}
          >
            {project.period}
          </span>
        </div>
        <span
          className={`flex h-10 w-10 flex-none items-center justify-center rounded-full transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 ${
            isLead
              ? "bg-white/10 text-paper group-hover:bg-accent group-hover:text-accent-ink"
              : "bg-paper-2 text-ink group-hover:bg-ink group-hover:text-paper"
          }`}
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          <span className="sr-only">상세 보기</span>
        </span>
      </div>

      <h3
        className={`font-bold text-balance ${
          isLead
            ? "text-[clamp(1.75rem,3.6vw,2.875rem)] leading-[1.12] tracking-[-0.04em]"
            : "text-[clamp(1.375rem,2.1vw,1.75rem)] leading-[1.25] tracking-[-0.035em]"
        }`}
      >
        {noBreakDots(project.title)}
      </h3>

      <p
        className={`mt-4 leading-[1.75] ${
          isLead
            ? "max-w-[62ch] text-[15px] text-paper/60 md:text-base"
            : "text-[15px] text-muted"
        }`}
      >
        {project.description}
      </p>

      <div className="mt-auto pt-8">
        <p
          className={`font-mono text-[12px] leading-relaxed ${
            isLead ? "text-paper/90" : "text-ink"
          }`}
        >
          {project.techStack.join("  ·  ")}
        </p>

        {hasLinks && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.playStoreUrl && (
              <StoreLink
                href={project.playStoreUrl}
                label="Google Play"
                dark={isLead}
              >
                <PlayStoreIcon className="h-3.5 w-3.5" />
              </StoreLink>
            )}
            {project.appStoreUrl && (
              <StoreLink
                href={project.appStoreUrl}
                label="App Store"
                dark={isLead}
              >
                <AppStoreIcon className="h-3.5 w-3.5" />
              </StoreLink>
            )}
            {project.githubUrl && (
              <StoreLink href={project.githubUrl} label="GitHub" dark={isLead}>
                <GitHubIcon className="h-3.5 w-3.5" />
              </StoreLink>
            )}
            {project.liveUrl && (
              <StoreLink href={project.liveUrl} label="Live" dark={isLead}>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              </StoreLink>
            )}
          </div>
        )}
      </div>
    </>
  );
}

function StoreLink({
  href,
  label,
  dark,
  children,
}: {
  href: string;
  label: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`relative z-10 inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-semibold transition-colors ${
        dark
          ? "bg-white text-[#17160f] hover:bg-accent hover:text-accent-ink"
          : "bg-paper-2 text-ink hover:bg-ink hover:text-paper"
      }`}
    >
      {children}
      {label}
    </a>
  );
}

function DrawerBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h4 className="mb-4 text-[19px] font-bold tracking-[-0.025em] text-ink">{label}</h4>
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
      className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
        primary
          ? "bg-ink text-paper hover:bg-accent hover:text-accent-ink"
          : "bg-card text-ink hover:bg-ink hover:text-paper"
      }`}
    >
      {children}
    </a>
  );
}
