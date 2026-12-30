"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { magnet } from "@/config/portfolio";

type Props = {
  href: string;
  variant: "primary" | "social" | "experience-link";
  label?: string;
  children: ReactNode;
};

export default function MagneticLink({ children, href, variant, label }: Props) {
  const spring = { stiffness: magnet.stiffness, damping: magnet.damping };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  // The label inherits the surface translation, so only add its extra travel.
  const innerX = useTransform(x, value => value * (magnet.innerStrength - 1));
  const innerY = useTransform(y, value => value * (magnet.innerStrength - 1));

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (!magnet.enabled || event.pointerType !== "mouse" ||
      !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    // Only the two inner layers move. The link's hit area stays fixed.
    const bounds = event.currentTarget.getBoundingClientRect();
    const dx = 2 * (event.clientX - bounds.left) / bounds.width - 1;
    const dy = 2 * (event.clientY - bounds.top) / bounds.height - 1;
    const strength = variant === "social" ? magnet.iconStrength : magnet.strength;
    const scale = strength / Math.max(1, Math.hypot(dx, dy));
    x.set(dx * scale);
    y.set(dy * scale);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <a className={`magnetic ${variant}`} href={href} aria-label={label}
      onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      <motion.span className="surface" style={{ x, y }}>
        <motion.span className="surface-label" style={{ x: innerX, y: innerY }}>
          {children}
        </motion.span>
      </motion.span>
    </a>
  );
}
