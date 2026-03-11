"use client";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import { useState } from "react";
import Typography from "./Typography";

export default function AutoScrollList({ items }) {
  const y = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  const SPEED = 30;

  useAnimationFrame((t, delta) => {
    if (isPaused) return;

    const moveBy = (delta / 1000) * SPEED;
    y.set(y.get() - moveBy);

    if (Math.abs(y.get()) > 300) {
      // adjust to half content height
      y.set(0);
    }
  });

  return (
    <div
      className="relative overflow-hidden h-[200px] sm:h-[240px] md:h-[260px] mt-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Fade overlays */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-[#FFF6EE] to-transparent z-10" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#FFF6EE] to-transparent z-10" />

      <motion.ul style={{ y }} className="space-y-3">
        {[...items, ...items].map((item, i) => (
          <li
            key={i}
            className="bg-white rounded-full border border-soft px-4 py-2"
          >
            <Typography
              as="span"
              variant="h6"
            >
              {item}
            </Typography>
          </li>
        ))}
      </motion.ul>

    </div>
  );
}
