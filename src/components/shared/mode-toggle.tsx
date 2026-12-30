"use client";

import { labels } from "@/config/portfolio";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button aria-label={labels.theme} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <Sun size={19} className="sun" />
      <Moon size={19} className="moon" />
    </button>
  );
}
