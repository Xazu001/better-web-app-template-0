import * as React from "react";
import { useRouteLoaderData } from "react-router";

import { Button } from "#/components/ui/button";
import { Icon } from "#/components/ui/icon";

import type { loader } from "#/root.server";
import type { ThemeValue } from "$/lib/cookies";

// ──────────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────────

export function ThemeToggle() {
  const data = useRouteLoaderData<typeof loader>("root");
  const loaderTheme: ThemeValue = data?.theme ?? "system";
  const [theme, setTheme] = React.useState(loaderTheme);
  const [syncedLoaderTheme, setSyncedLoaderTheme] = React.useState(loaderTheme);
  const next: ThemeValue = theme === "system" ? "light" : theme === "light" ? "dark" : "system";

  // Re-sync when the loader theme changes (e.g. after navigation)
  if (loaderTheme !== syncedLoaderTheme) {
    setSyncedLoaderTheme(loaderTheme);
    setTheme(loaderTheme);
  }

  const toggle = () => {
    // "system" resolves via prefers-color-scheme; the init script's media
    // listener keeps it in sync afterwards
    const resolved =
      next === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : next;
    document.documentElement.className = resolved;
    // Same format as themeCookie.serialize: encodeURIComponent(btoa(JSON.stringify(value)))
    document.cookie = `theme=${encodeURIComponent(btoa(JSON.stringify(next)))}; Max-Age=31536000; Path=/; SameSite=Lax`;
    setTheme(next);
  };

  const themeIcon =
    next === "light" ? (
      <Icon.Sun size="sm" />
    ) : next === "dark" ? (
      <Icon.Moon size="sm" />
    ) : (
      <Icon.SunMoon size="sm" />
    );

  return (
    <Button
      type="button"
      variant="elevation-1"
      size="sm"
      iconButton
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`${next[0].toUpperCase()}${next.slice(1)} theme`}
      Icon={themeIcon}
    />
  );
}
