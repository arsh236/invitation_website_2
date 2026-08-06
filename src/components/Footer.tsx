"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [invitationUrl, setInvitationUrl] = useState("https://arshad-najiya.vercel.app");
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const url = window.location.href;
      const timeout = setTimeout(() => {
        setInvitationUrl(url);
      }, 0);
      return () => clearTimeout(timeout);
    }
  }, []);

  const shareMessage = `Assalamu Alaikum,

With the blessings of Allah,

We are happy to invite you and your family
to the wedding ceremony of

Arshad ❤️ Najiya

Date:
13 September 2026

Venue:
Ragamalika Auditorium

Please join us and bless the couple.

Invitation:
${invitationUrl}`;

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;

  useEffect(() => {
    // Show tooltip reminder to share invitation after 5 seconds of loading
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Floating WhatsApp Share Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="bg-primary-dark text-gold-base border border-gold-base/30 rounded-lg px-3 py-1.5 text-[10px] uppercase font-cinzel font-medium tracking-wider shadow-lg max-w-[180px] text-center relative pointer-events-auto"
            >
              Share Invitation
              {/* Close button inside tooltip */}
              <button 
                onClick={() => setShowTooltip(false)} 
                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gold-dark text-white flex items-center justify-center text-[8px] cursor-pointer"
              >
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowTooltip(false)}
          className="w-12 h-12 rounded-full blue-gradient-bg border-2 border-gold-base flex items-center justify-center text-gold-base shadow-xl cursor-pointer hover:border-gold-light focus:outline-none focus:ring-2 focus:ring-gold-base/50 relative overflow-hidden"
          aria-label="Share invitation on WhatsApp"
        >
          {/* Subtle gold rotation glow */}
          <div className="absolute inset-0 bg-radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)" />
          {/* Symmetrical custom SVG WhatsApp icon styled in gold */}
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-gold-base"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.717-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.023-5.11-2.885-6.974C16.526 1.909 14.058.882 11.433.882c-5.448 0-9.886 4.43-9.89 9.862 0 1.696.455 3.353 1.32 4.804l-1.007 3.68 3.778-.992zm11.233-7.58c-.287-.143-1.697-.838-1.959-.933-.262-.096-.452-.143-.642.143-.19.287-.735.933-.9.122-.167-.19-.332-.382-.642-.556-.309-.174-1.03-.424-1.782-1.096-.582-.519-.974-1.16-1.088-1.353-.114-.193-.012-.297.085-.393.088-.086.19-.22.285-.33.095-.11.127-.188.19-.314.064-.125.033-.235-.015-.33-.048-.096-.453-1.092-.62-1.49-.162-.392-.326-.34-.452-.346-.117-.006-.25-.007-.382-.007-.132 0-.348.049-.53.247-.182.197-.696.68-.696 1.657s.71 1.916.81 2.049c.099.13 1.398 2.135 3.387 2.993.473.204.842.326 1.129.418.475.15.908.129 1.25.078.38-.057 1.697-.694 1.936-1.365.239-.672.239-1.25.167-1.366-.072-.116-.262-.196-.55-.34z" />
          </svg>
        </motion.a>
      </div>

      {/* Main Footer Section */}
      <footer className="py-16 bg-[#0B2545] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 islamic-bg-grid-dark opacity-10 pointer-events-none" />
        
        {/* Top gold divider line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <div className="z-10 relative max-w-xl mx-auto px-4 flex flex-col items-center">
          {/* Mini Calligraphic Crest */}
          <div className="text-gold-base w-8 h-8 mb-4">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <path d="M50 20 L58 40 L80 40 L62 52 L70 72 L50 60 L30 72 L38 52 L20 40 L42 40 Z" />
            </svg>
          </div>

          {/* With Love */}
          <p className="font-cinzel text-[10px] tracking-[0.25em] text-gold-light uppercase font-bold mb-2">
            With Love
          </p>
          <p className="font-great-vibes text-white text-2xl md:text-3xl mb-1">
            Family &amp; Friends
          </p>

          <div className="w-16 h-[0.5px] bg-[#D4AF37]/35 my-4" />

          {/* Hashtag */}
          <p className="font-cinzel text-xs md:text-sm tracking-[0.2em] text-[#D4AF37] font-semibold uppercase mb-6 hover:scale-105 transition-transform duration-300">
            #ArshadWedsNajiya
          </p>

          {/* Copyright / Greeting */}
          <p className="font-poppins text-[9px] tracking-widest text-[#FAF9F5]/40 uppercase mt-4">
            May Allah bless this union and keep us united in goodness.
          </p>
        </div>
      </footer>
    </>
  );
}
