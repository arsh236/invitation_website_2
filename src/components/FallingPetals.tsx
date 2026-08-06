"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  x: number; // Starting percentage left (0 to 100)
  size: number; // Width/Height in px
  delay: number; // Animation delay in seconds
  duration: number; // Animation duration in seconds
  rotate: number; // Rotation angle
  color: string;
  opacity: number;
  sway1: number; // Random horizontal sway 1
  sway2: number; // Random horizontal sway 2
}

const BLUE_SHADES = [
  "#002060", // Royal blue
  "#0B2545", // Deep dark blue
  "#134074", // Lighter royal blue
  "rgba(0, 32, 96, 0.6)",
  "rgba(19, 64, 116, 0.4)",
];

export default function FallingPetals({ count = 25 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate petals parameters once mounted to avoid SSR mismatch and keep rendering pure
    const generated: Petal[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // 0% to 100% of viewport width
      size: Math.random() * 15 + 8, // 8px to 23px
      delay: Math.random() * 8, // up to 8s delay before starting
      duration: Math.random() * 10 + 10, // 10s to 20s to drift top-to-bottom
      rotate: Math.random() * 360, // starting angle
      color: BLUE_SHADES[Math.floor(Math.random() * BLUE_SHADES.length)],
      opacity: Math.random() * 0.5 + 0.3, // 0.3 to 0.8 opacity
      sway1: Math.random() * 100 - 50, // horizontal sway target 1
      sway2: Math.random() * 60 - 30,  // horizontal sway target 2
    }));
    
    // Set state asynchronously to avoid synchronous effect warnings
    const timeout = setTimeout(() => {
      setPetals(generated);
    }, 0);

    return () => clearTimeout(timeout);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 select-none">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            width: petal.size,
            height: petal.size,
            color: petal.color,
            opacity: petal.opacity,
            top: -20, // Start just above viewport
          }}
          initial={{ y: -20, x: 0, rotate: petal.rotate }}
          animate={{
            y: "105vh",
            x: [0, petal.sway1, petal.sway2, 0], // sway left and right using precalculated values
            rotate: [petal.rotate, petal.rotate + 180, petal.rotate + 360, petal.rotate + 540],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Detailed elegant floral petal SVG shape */}
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full transform"
          >
            <path d="M12 2C15.866 2 19 6.02944 19 11C19 15.9706 15.866 22 12 22C8.13401 22 5 15.9706 5 11C5 6.02944 8.13401 2 12 2Z" />
            {/* Subtle inner lines to look like leaf/petal details */}
            <path
              d="M12 5V21"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.5"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
