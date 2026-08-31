"use client";

import { motion } from "framer-motion";

interface Orb {
  className: string;
  delay?: number;
}

interface AmbientBackgroundProps {
  orbs: Orb[];
  grid?: boolean;
}

/**
 * Shared ambient depth layer — floating blurred orbs plus an optional faint
 * grid texture. Keeps every section tied to the same accent-only palette
 * instead of Hero being the only section with visual depth.
 */
export default function AmbientBackground({
  orbs,
  grid = false,
}: AmbientBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: orb.delay ?? 0,
            ease: "easeInOut",
          }}
        />
      ))}
      {grid && (
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--text-secondary) 1px, transparent 1px),
              linear-gradient(90deg, var(--text-secondary) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      )}
    </div>
  );
}
