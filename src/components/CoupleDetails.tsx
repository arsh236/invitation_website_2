"use client";

import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";

export default function CoupleDetails() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  } as const;

  return (
    <section className="py-16 px-4 md:px-8 bg-[#F8F7F2] relative overflow-hidden">
      {/* Subtle Islamic Geometric Pattern Background */}
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.03] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cinzel text-xs md:text-sm tracking-[0.25em] text-gold-dark font-bold uppercase"
          >
            The Happy Union
          </motion.h3>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[1px] w-24 bg-gold-base mx-auto mt-4 mb-2"
          />
        </div>

        {/* Symmetrical Two-Column Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-11 gap-12 lg:gap-0 items-stretch"
        >
          {/* Groom's Card */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-5 bg-white border border-gold-base/20 rounded-xl p-8 md:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden gold-border-glow group"
          >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-base pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-base pointer-events-none" />
            
            <div className="text-center">
              <span className="font-great-vibes text-gold-base text-3xl md:text-4xl block mb-2">Groom</span>
              <h4 className="font-cinzel text-[#002060] text-3xl md:text-4xl font-bold tracking-widest uppercase mb-4">
                Arshad
              </h4>
              
              <div className="w-16 h-[1px] bg-[#002060]/10 mx-auto my-4" />
              
              <p className="font-cinzel text-[11px] md:text-xs tracking-[0.2em] uppercase font-bold text-gold-dark mb-1">
                Son of
              </p>
              <p className="font-playfair text-[#0B2545] text-base md:text-lg font-medium leading-relaxed mb-4">
                Azeez (Late) <br />
                <span className="font-poppins text-xs font-semibold text-[#134074]">&</span> <br />
                Nabeesa Azeez
              </p>

              <p className="font-cinzel text-[11px] md:text-xs tracking-[0.2em] uppercase font-bold text-gold-dark mt-6 mb-1">
                Residence
              </p>
              <p className="font-poppins text-xs text-[#134074] font-medium leading-loose max-w-xs mx-auto">
                Athupurath House,<br />
                Kalappadi, Desamangalam,<br />
                Thrissur, Kerala
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-2">
              <span className="font-cinzel text-[9px] tracking-widest text-[#002060]/50 uppercase">Contact Groom</span>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="tel:+917994295190"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold-base/50 bg-white hover:bg-gold-base/10 text-gold-dark text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  <PhoneCall size={12} />
                  7994295190
                </a>
                <a
                  href="tel:+919946835721"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold-base/50 bg-white hover:bg-gold-base/10 text-gold-dark text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  <PhoneCall size={12} />
                  9946835721
                </a>
              </div>
            </div>
          </motion.div>

          {/* Symmetrical Divider (Ornate Gold Element) */}
          <div className="lg:col-span-1 flex flex-row lg:flex-col items-center justify-center gap-4 py-2 lg:py-0">
            <div className="h-[1px] lg:h-32 w-16 lg:w-[1px] bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-gold-base text-xl flex items-center justify-center font-great-vibes"
            >
              weds
            </motion.div>
            <div className="h-[1px] lg:h-32 w-16 lg:w-[1px] bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />
          </div>

          {/* Bride's Card */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-5 bg-white border border-gold-base/20 rounded-xl p-8 md:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden gold-border-glow group"
          >
            {/* Corner decorations */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-base pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-base pointer-events-none" />

            <div className="text-center">
              <span className="font-great-vibes text-gold-base text-3xl md:text-4xl block mb-2">Bride</span>
              <h4 className="font-cinzel text-[#002060] text-3xl md:text-4xl font-bold tracking-widest uppercase mb-4">
                Najiya
              </h4>
              
              <div className="w-16 h-[1px] bg-[#002060]/10 mx-auto my-4" />

              <p className="font-cinzel text-[11px] md:text-xs tracking-[0.2em] uppercase font-bold text-gold-dark mb-1">
                Daughter of
              </p>
              <p className="font-playfair text-[#0B2545] text-base md:text-lg font-medium leading-relaxed mb-4">
                Noushad P P <br />
                <span className="font-poppins text-xs font-semibold text-[#134074]">&</span> <br />
                Shajila K P
              </p>

              <p className="font-cinzel text-[11px] md:text-xs tracking-[0.2em] uppercase font-bold text-gold-dark mt-6 mb-1">
                Residence
              </p>
              <p className="font-poppins text-xs text-[#134074] font-medium leading-loose max-w-xs mx-auto">
                Puthan Peedikayil House,<br />
                Nellikkattiri P.O, Vattolly,<br />
                Kerala
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-2">
              <span className="font-cinzel text-[9px] tracking-widest text-[#002060]/50 uppercase">Contact Bride&apos;s Family</span>
              <div className="flex justify-center gap-3">
                <a
                  href="tel:+917994295190" // Standard phone, can be adjusted
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold-base/50 bg-white hover:bg-gold-base/10 text-gold-dark text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  <PhoneCall size={12} />
                  Call Family
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
