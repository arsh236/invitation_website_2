"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import FallingPetals from "./FallingPetals";

interface OpeningScreenProps {
  onOpen: () => void;
}

export default function OpeningScreen({ onOpen }: OpeningScreenProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        y: "-100vh",
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-between p-6 md:p-12 overflow-hidden"
    >
      {/* Luxury Royal Blue & Gold Ornamental Frame */}
      <div className="absolute inset-4 md:inset-8 border border-gold-base/30 rounded-lg pointer-events-none" />
      <div className="absolute inset-5 md:inset-9 border-2 border-gold-base/50 rounded-lg pointer-events-none" />
      
      {/* Corner Ornaments */}
      <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-gold-dark pointer-events-none" />
      <div className="absolute top-8 right-8 w-8 h-8 border-t-2 border-r-2 border-gold-dark pointer-events-none" />
      <div className="absolute bottom-8 left-8 w-8 h-8 border-b-2 border-l-2 border-gold-dark pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-gold-dark pointer-events-none" />

      {/* Subtle Islamic Geometric Grid Background (Low opacity) */}
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.04] pointer-events-none" />

      {/* Floating Petals for opening sequence (Blue) */}
      <FallingPetals count={15} />

      {/* Centered Decorative Islamic Star/Medallion (Golden rotating outline) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-30">
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          width="320"
          height="320"
          viewBox="0 0 100 100"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="0.3"
          className="w-[280px] h-[280px] md:w-[380px] md:h-[380px]"
        >
          {/* 8-Pointed Star (Rub el Hizb style) */}
          <path d="M50 5 L95 50 L50 95 L5 50 Z" />
          <path d="M18.2 18.2 L81.8 18.2 L81.8 81.8 L18.2 81.8 Z" />
          {/* Inner concentric geometric circles */}
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="20" />
          <circle cx="50" cy="50" r="10" />
        </motion.svg>
      </div>

      {/* 1. Header (Silent space / small emblem) */}
      <div className="z-10 mt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-12 h-12 flex items-center justify-center"
        >
          <svg viewBox="0 0 100 100" className="w-10 h-10 fill-gold-base">
            {/* Elegant Calligraphic-style crest */}
            <path d="M50 10 L55 35 L80 35 L60 50 L70 75 L50 60 L30 75 L40 50 L20 35 L45 35 Z" />
          </svg>
        </motion.div>
      </div>

      {/* 2. Content Center: Arabic Calligraphy + Names Reveal */}
      <div className="z-10 flex flex-col items-center justify-center text-center max-w-lg">
        {/* Arabic Bismillah */}
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 1.2 }}
          className="font-playfair text-[#0b2545] text-lg md:text-xl font-medium tracking-wide mb-8 opacity-80"
        >
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </motion.p>

        {/* Groom's Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="font-cinzel text-[#002060] text-3xl md:text-5xl font-semibold tracking-widest uppercase my-2 drop-shadow-sm"
        >
          Arshad
        </motion.h1>

        {/* Heart Connector */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.2, duration: 0.8, type: "spring" }}
          className="my-3 font-great-vibes text-gold-base text-3xl md:text-4xl"
        >
          ❤️
        </motion.div>

        {/* Bride's Name */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="font-cinzel text-[#002060] text-3xl md:text-5xl font-semibold tracking-widest uppercase my-2 drop-shadow-sm"
        >
          Najiya
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 1 }}
          className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-base to-transparent my-6"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 1 }}
          className="font-cinzel text-gold-dark text-[11px] md:text-xs tracking-[0.25em] uppercase font-bold"
        >
          Under the Blessings of Allah
        </motion.p>
      </div>

      {/* 3. Footer Action: Open button */}
      <div className="z-10 mb-8">
        <motion.button
          onClick={onOpen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.0, duration: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative inline-flex items-center justify-center px-10 py-3.5 border-2 border-gold-base bg-[#002060] text-[#D4AF37] font-cinzel text-xs md:text-sm font-semibold uppercase tracking-[0.2em] rounded shadow-xl cursor-pointer hover:bg-[#0B2545] hover:text-[#C5A059] transition-all duration-300 group overflow-hidden"
        >
          {/* Shine effect across button */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12" />
          Open Invitation
        </motion.button>
      </div>
    </motion.div>
  );
}
