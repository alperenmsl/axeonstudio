"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export function Bridge() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 55%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const dotOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  return (
    <div ref={ref} aria-hidden className="relative mx-auto h-40 w-px sm:h-56">
      <motion.div
        style={{ scaleY: reduce ? 1 : scaleY, transformOrigin: "top" }}
        className="h-full w-px bg-gradient-to-b from-transparent via-white/40 to-white"
      />
      <motion.span
        style={{ opacity: reduce ? 1 : dotOpacity }}
        className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_4px_rgba(255,255,255,0.35)]"
      />
    </div>
  );
}
