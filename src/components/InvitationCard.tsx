"use client";

import { motion } from "framer-motion";

export default function InvitationCard() {
  return (
    <section className="py-20 px-4 md:px-8 bg-white relative overflow-hidden flex justify-center items-center">
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.02] pointer-events-none" />

      {/* Main card representation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-3xl w-full bg-[#FAF9F5] border border-gold-base/30 rounded-2xl p-6 md:p-16 shadow-2xl relative overflow-hidden gold-border-glow select-none"
      >
        {/* Paper texture overlay (subtle cream-to-white gradient) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/80 via-[#FAF9F5]/40 to-[#F2EFE8]/80 pointer-events-none" />

        {/* Double Inner Borders (Foil Effect) */}
        <div className="absolute inset-4 border border-gold-base/40 rounded-xl pointer-events-none" />
        <div className="absolute inset-[18px] border-2 border-[#002060]/15 rounded-xl pointer-events-none" />

        {/* Royal Blue Floral Corners (Ornate SVG Ornaments) */}
        {/* Top-Left Corner */}
        <div className="absolute top-6 left-6 w-20 h-20 text-[#002060] pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M5 25 C5 10, 10 5, 25 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M5 5 L15 15" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 2 C16 4, 18 8, 15 12 C12 16, 8 14, 6 10 C4 6, 8 0, 12 2 Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="25" cy="5" r="3" fill="#D4AF37" />
            <circle cx="5" cy="25" r="3" fill="#D4AF37" />
          </svg>
        </div>

        {/* Top-Right Corner */}
        <div className="absolute top-6 right-6 w-20 h-20 text-[#002060] pointer-events-none transform scale-x-[-1]">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M5 25 C5 10, 10 5, 25 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M5 5 L15 15" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 2 C16 4, 18 8, 15 12 C12 16, 8 14, 6 10 C4 6, 8 0, 12 2 Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="25" cy="5" r="3" fill="#D4AF37" />
            <circle cx="5" cy="25" r="3" fill="#D4AF37" />
          </svg>
        </div>

        {/* Bottom-Left Corner */}
        <div className="absolute bottom-6 left-6 w-20 h-20 text-[#002060] pointer-events-none transform scale-y-[-1]">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M5 25 C5 10, 10 5, 25 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M5 5 L15 15" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 2 C16 4, 18 8, 15 12 C12 16, 8 14, 6 10 C4 6, 8 0, 12 2 Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="25" cy="5" r="3" fill="#D4AF37" />
            <circle cx="5" cy="25" r="3" fill="#D4AF37" />
          </svg>
        </div>

        {/* Bottom-Right Corner */}
        <div className="absolute bottom-6 right-6 w-20 h-20 text-[#002060] pointer-events-none transform scale-x-[-1] scale-y-[-1]">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M5 25 C5 10, 10 5, 25 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M5 5 L15 15" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 2 C16 4, 18 8, 15 12 C12 16, 8 14, 6 10 C4 6, 8 0, 12 2 Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="25" cy="5" r="3" fill="#D4AF37" />
            <circle cx="5" cy="25" r="3" fill="#D4AF37" />
          </svg>
        </div>

        {/* Card Content */}
        <div className="z-10 relative text-center py-6 px-4 md:px-8">
          {/* Card Header Emblem */}
          <div className="text-gold-base w-12 h-12 mx-auto mb-6">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <path d="M50 15 L62 38 L87 38 L67 52 L76 77 L50 62 L24 77 L33 52 L13 38 L38 38 Z" />
            </svg>
          </div>

          {/* Invitation Title */}
          <h4 className="font-cinzel text-xs md:text-sm tracking-[0.35em] text-[#002060] font-bold uppercase mb-8">
            The Invitation
          </h4>

          {/* Main Body */}
          <div className="space-y-6 max-w-xl mx-auto">
            <p className="font-playfair text-[#0B2545] text-lg md:text-2xl italic leading-relaxed">
              &ldquo;We warmly invite you and your family
              to join us as we celebrate the wedding of our beloved son.&rdquo;
            </p>

            <div className="w-12 h-[1px] bg-gold-base/50 mx-auto my-4" />

            <p className="font-poppins text-[#134074] text-xs md:text-sm leading-loose font-medium tracking-wide">
              Your presence and blessings will make this occasion truly special.
            </p>
          </div>

          {/* Calligraphic Flourish */}
          <p className="font-great-vibes text-gold-base text-4xl mt-8">
            In Sha Allah
          </p>
        </div>
      </motion.div>
    </section>
  );
}
