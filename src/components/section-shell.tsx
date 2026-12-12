import React from "react";

interface SectionShellProps {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared section frame: index label ("01 / Skills") above the headline,
 * then content at full width. Hairline rule on top.
 */
export function SectionShell({
  id,
  index,
  label,
  title,
  lead,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section id={id} className={`px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-[1200px] border-t border-rule py-20 md:py-28">
        <header className="mb-12 md:mb-16">
          <div className="mb-6 flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-accent tabular-nums">{index}</span>
            <span className="eyebrow">{label}</span>
          </div>
          <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink text-balance">
            {title}
          </h2>
          {lead && (
            <p className="mt-5 max-w-[62ch] text-[15px] md:text-base leading-relaxed text-muted">{lead}</p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
