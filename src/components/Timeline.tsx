"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Award } from "lucide-react";

export default function Timeline() {
  const details = [
    {
      icon: <Calendar className="w-6 h-6 text-[#D4AF37]" />,
      title: "Wedding Date",
      primaryText: "13 September 2026",
      secondaryText: "Sunday",
    },
    {
      icon: <MapPin className="w-6 h-6 text-[#D4AF37]" />,
      title: "Venue",
      primaryText: "Ragamalika Auditorium",
      secondaryText: "Thrissur, Kerala",
    },
    {
      icon: <Clock className="w-6 h-6 text-[#D4AF37]" />,
      title: "Time",
      primaryText: "11:00 AM - 2:00 PM",
      secondaryText: "IST",
    },
    {
      icon: <Award className="w-6 h-6 text-[#D4AF37]" />,
      title: "Nikkah Ceremony",
      primaryText: "1:30 PM",
      secondaryText: "Solemnization",
    },
  ];

  const timelineEvents = [
    {
      time: "11:00 AM",
      title: "Wedding Ceremony Starts",
      description: "Welcoming the esteemed guests and families to celebrate this auspicious day.",
    },
    {
      time: "1:30 PM",
      title: "The Nikkah Ceremony",
      description: "The sacred marriage contract solemnization under Islamic traditions.",
    },
    {
      time: "2:00 PM",
      title: "Lunch & Celebration",
      description: "A traditional luxury feast served to celebrate the union of Arshad & Najiya.",
    },
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-[#F8F7F2] relative overflow-hidden">
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.03] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="font-cinzel text-xs md:text-sm tracking-[0.25em] text-gold-dark font-bold uppercase mb-2">
            Wedding Schedule
          </h3>
          <h2 className="font-cinzel text-[#002060] text-2xl md:text-3xl font-bold tracking-widest uppercase">
            Details &amp; Timeline
          </h2>
          <div className="h-[1px] w-24 bg-gold-base mx-auto mt-4" />
        </div>

        {/* 1. Details Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {details.map((detail, index) => (
            <motion.div
              key={detail.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white border border-gold-base/20 rounded-xl p-6 shadow-lg flex flex-col items-center text-center relative overflow-hidden group hover:border-[#D4AF37] transition-all duration-300 gold-border-glow"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-dark via-gold-base to-gold-light" />
              
              <div className="w-12 h-12 rounded-full bg-[#0B2545]/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {detail.icon}
              </div>

              <h4 className="font-cinzel text-xs tracking-wider text-[#002060] font-bold uppercase mb-2">
                {detail.title}
              </h4>
              
              <p className="font-playfair text-[#0B2545] text-base md:text-lg font-semibold leading-relaxed">
                {detail.primaryText}
              </p>
              
              <p className="font-poppins text-xs text-[#134074] mt-1 font-medium">
                {detail.secondaryText}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 2. Elegant Vertical Timeline */}
        <div className="max-w-2xl mx-auto">
          <div className="relative border-l-2 border-gold-base/30 ml-4 md:ml-32 py-4 space-y-12">
            
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.time}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="relative"
              >
                {/* Time Indicator on Left (Desktop) */}
                <div className="absolute -left-4 md:-left-36 top-1.5 md:w-28 text-left md:text-right font-cinzel text-[#002060] text-sm font-bold tracking-wider">
                  {event.time}
                </div>

                {/* Timeline node circle */}
                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full border-2 border-[#D4AF37] bg-white z-10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#002060]" />
                </div>

                {/* Event Description Card */}
                <div className="ml-8 md:ml-8 bg-white border border-gold-base/10 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  {/* Title */}
                  <h4 className="font-cinzel text-sm md:text-base font-bold text-[#002060] tracking-wide mb-2">
                    {event.title}
                  </h4>
                  {/* Description */}
                  <p className="font-poppins text-xs md:text-sm text-[#134074] leading-relaxed font-medium">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
