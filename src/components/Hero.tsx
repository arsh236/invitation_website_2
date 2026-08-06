"use client";

import { motion } from "framer-motion";
import FallingPetals from "./FallingPetals";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-16 px-4 md:px-8 bg-[#F8F7F2] overflow-hidden">
      {/* Subtle Islamic Geometric Pattern Background */}
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.03] pointer-events-none" />

      {/* Falling Petals overlay */}
      <FallingPetals count={20} />

      {/* Hero Outer Border Frame (Luxury Gold & Royal Blue) */}
      <div className="absolute inset-4 md:inset-8 border border-gold-base/20 rounded-lg pointer-events-none" />
      <div className="absolute inset-5 md:inset-9 border-2 border-[#002060]/10 rounded-lg pointer-events-none" />

      {/* Corner Ornate SVGs (Floral Corner Accents) */}
      <div className="absolute top-8 left-8 w-16 h-16 pointer-events-none select-none text-gold-base opacity-40">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full transform">
          <path d="M0 0 H 30 Q 30 30, 0 30 Z M0 0 V 30 Q 30 30, 30 0 Z" />
          <path d="M10 10 C 25 15, 15 25, 10 10" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <div className="absolute top-8 right-8 w-16 h-16 pointer-events-none select-none text-gold-base opacity-40">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full transform scale-x-[-1]">
          <path d="M0 0 H 30 Q 30 30, 0 30 Z M0 0 V 30 Q 30 30, 30 0 Z" />
          <path d="M10 10 C 25 15, 15 25, 10 10" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <div className="absolute bottom-8 left-8 w-16 h-16 pointer-events-none select-none text-gold-base opacity-40">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full transform scale-y-[-1]">
          <path d="M0 0 H 30 Q 30 30, 0 30 Z M0 0 V 30 Q 30 30, 30 0 Z" />
          <path d="M10 10 C 25 15, 15 25, 10 10" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <div className="absolute bottom-8 right-8 w-16 h-16 pointer-events-none select-none text-gold-base opacity-40">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full transform scale-x-[-1] scale-y-[-1]">
          <path d="M0 0 H 30 Q 30 30, 0 30 Z M0 0 V 30 Q 30 30, 30 0 Z" />
          <path d="M10 10 C 25 15, 15 25, 10 10" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* Main Container */}
      <div className="z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
        {/* Animated Islamic crest header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-gold-base w-16 h-16 mb-4 flex items-center justify-center"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            {/* Elegant luxury medallion shape */}
            <path d="M50 0 C60 25, 75 40, 100 50 C75 60, 60 75, 50 100 C40 75, 25 60, 0 50 C25 40, 40 25, 50 0 Z" />
            <circle cx="50" cy="50" r="12" fill="#F8F7F2" />
            <path d="M50 42 C54 42, 58 45, 58 50 C58 55, 54 58, 50 58 C46 58, 42 55, 42 50 C42 45, 46 42, 50 42 Z" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Bismillah in Arabic */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="font-playfair text-[#0B2545] text-xl md:text-2xl tracking-widest font-semibold mb-6"
        >
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-cinzel text-gold-dark text-[11px] md:text-[13px] tracking-[0.3em] uppercase font-bold mb-8"
        >
          Together with their families
        </motion.p>

        {/* Couple Names */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 my-4">
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 1.2 }}
            className="font-cinzel text-5xl md:text-7xl font-bold tracking-widest text-[#002060] drop-shadow-sm hover:scale-[1.02] transition-transform duration-300"
          >
            Arshad
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="font-great-vibes text-gold-base text-4xl md:text-5xl my-2 md:my-0 select-none animate-pulse"
          >
            ❤️
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 1.2 }}
            className="font-cinzel text-5xl md:text-7xl font-bold tracking-widest text-[#002060] drop-shadow-sm hover:scale-[1.02] transition-transform duration-300"
          >
            Najiya
          </motion.h2>
        </div>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 120 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-8"
        />

        {/* Call to Marriage */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="font-cinzel text-gold-dark text-xs md:text-sm tracking-[0.25em] uppercase font-bold mb-4"
        >
          Are getting married
        </motion.p>

        {/* Date Teaser */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.9 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="font-playfair text-[#134074] text-lg md:text-xl font-medium tracking-wide mt-2"
        >
          13 September 2026
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, delay: 2.5 }}
          className="absolute bottom-12 flex flex-col items-center gap-1 cursor-pointer"
        >
          <span className="font-cinzel text-[9px] tracking-[0.2em] text-[#002060]/60 uppercase">Scroll to view</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#002060]/50 animate-bounce">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
