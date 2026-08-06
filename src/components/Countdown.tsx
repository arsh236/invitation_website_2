"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  // Target: 13 September 2026, 11:00 AM IST (UTC +5:30)
  const targetDate = new Date("2026-09-13T11:00:00+05:30").getTime();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isClient, setIsClient] = useState(false);  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate - Date.now();
      
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    // Defer state updates to avoid synchronous setState warnings in effects
    const timeout = setTimeout(() => {
      setIsClient(true);
      setTimeLeft(calculateTimeLeft());
    }, 0);

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(timer);
    };
  }, [targetDate]);
  if (!isClient) {
    // Return empty placeholders to avoid SSR layout thrashing
    return (
      <div className="flex justify-center gap-3 md:gap-6 min-h-[100px]">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="w-16 h-20 md:w-24 md:h-28 rounded-lg bg-primary-dark border-2 border-gold-base/30 animate-pulse" />
        ))}
      </div>
    );
  }

  const timeItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-12 bg-white flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.02] pointer-events-none" />
      
      <div className="z-10 max-w-xl mx-auto text-center px-4">
        {/* Section Heading */}
        <h3 className="font-cinzel text-xs md:text-sm tracking-[0.2em] text-gold-dark font-bold uppercase mb-6">
          The Countdown Begins
        </h3>

        {/* Cards Row */}
        <div className="flex justify-center items-center gap-3 md:gap-6">
          {timeItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative w-20 h-24 md:w-28 md:h-32 rounded-lg bg-[#0B2545] border-2 border-[#D4AF37] shadow-xl flex flex-col items-center justify-center overflow-hidden group"
            >
              {/* Gold card accent reflections */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/5 to-transparent pointer-events-none" />
              
              {/* Card split border line (premium look) */}
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gold-base/20 z-0" />

              {/* Countdown Number */}
              <span className="font-cinzel text-2xl md:text-4xl font-extrabold text-[#D4AF37] z-10 select-none group-hover:scale-105 transition-transform duration-300">
                {String(item.value).padStart(2, "0")}
              </span>

              {/* Card Label */}
              <span className="font-poppins text-[9px] md:text-[10px] tracking-widest text-[#F8F7F2]/80 uppercase font-medium mt-1.5 z-10 select-none">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Marriage Date text */}
        <p className="font-playfair text-[#134074] text-xs md:text-sm font-medium tracking-wide mt-8">
          September 13, 2026 • Thrissur, Kerala
        </p>
      </div>
    </section>
  );
}
