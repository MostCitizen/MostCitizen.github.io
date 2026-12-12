"use client";

import * as React from "react";
import { useTheme } from "next-themes";

function useMounted() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return <span className="inline-block h-8 w-[4.5rem]" aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="inline-flex h-8 items-center gap-2 border border-rule px-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink hover:text-ink"
    >
      <span
        aria-hidden
        className={`h-2 w-2 rounded-full transition-colors ${isDark ? "bg-accent" : "bg-ink"}`}
      />
      {isDark ? "Dark" : "Light"}
    </button>
  );
}
