"use client";

import { useEffect, useRef } from "react";

export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let last = 0;
    let phase = 0;

    // Sweep a twisting ellipse around a ring, leaving each contour visible.
    function draw() {
      ctx.setTransform(2, 0, 0, 2, 540, 480);
      ctx.clearRect(-270, -240, 540, 480);
      const color = ctx.createLinearGradient(-195, 120, 198, -115);
      color.addColorStop(0, "#419bff");
      color.addColorStop(.38, "#7173ff");
      color.addColorStop(.69, "#bc86ff");
      color.addColorStop(1, "#ff9cbc");
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.05;
      ctx.rotate(-.48);
      for (let i = 0; i < 178; i++) {
        const a = i * Math.PI * 2 / 178;
        const twist = 1.5 * a + .6 + .45 * Math.sin(phase);
        const radius = 144 + 17 * Math.sin(3 * a + phase);
        ctx.beginPath();
        ctx.ellipse(radius * Math.cos(a), 105 * Math.sin(a) + 22 * Math.cos(2*a + phase),
          91, 37, a + twist, 0, 2 * Math.PI);
        ctx.stroke();
      }
    }

    function animate(time: number) {
      if (time - last >= 32) {
        phase += Math.min(time - last, 50) * .00038;
        last = time;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !reduce.matches) frame = requestAnimationFrame(animate);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return <canvas aria-hidden="true" width="1080" height="960" ref={ref}/>;
}
