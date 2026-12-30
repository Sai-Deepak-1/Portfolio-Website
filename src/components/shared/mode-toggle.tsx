"use client";

import { labels } from "@/config/portfolio";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button className="theme-toggle" aria-label={labels.theme} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <Sun size={19} className="sun" aria-hidden="true" />
      <Moon size={19} className="moon" aria-hidden="true" />
    </button>
  );
}
