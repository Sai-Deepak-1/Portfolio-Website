"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!reduced.matches && !entry.target.matches(":focus-within")) {
          entry.target.animate([
            { opacity: .55, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: 450, easing: "ease-out" });
        }
      }
    });
    document.querySelectorAll(".grid, .row").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}
