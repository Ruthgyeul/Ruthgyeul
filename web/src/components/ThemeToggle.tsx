"use client";

import { useTheme } from "@/hooks/useTheme";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "./ui/cn";
import { MoonIcon, SunIcon } from "./ui/icons";

/**
 * Light/dark switch. The icon is chosen with `dark:` classes rather than React
 * state, so it is correct on first paint, before hydration.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const { nav } = useI18n().ui;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={nav.toggleDarkTheme}
      aria-pressed={theme === null ? undefined : theme === "dark"}
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg",
        className,
      )}
    >
      <MoonIcon size={17} className="dark:hidden" />
      <SunIcon size={17} className="hidden dark:block" />
    </button>
  );
}
