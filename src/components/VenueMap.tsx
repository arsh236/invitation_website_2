"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, CalendarDays, QrCode, Navigation, Calendar } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export default function VenueMap() {
  const [invitationUrl, setInvitationUrl] = useState("https://arshad-najiya.vercel.app");
  const [icsUrl, setIcsUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentUrl = window.location.href;

      // Generate ICS contents for Apple Calendar / Outlook download
      const icsString = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        "URL:" + currentUrl,
        "DTSTART:20260913T053000Z", // 11:00 AM IST is 05:30 AM UTC
        "DTEND:20260913T083000Z",   // 02:00 PM IST is 08:30 AM UTC
        "SUMMARY:Arshad & Najiya Wedding",
        "DESCRIPTION:Assalamu Alaikum, We warmly invite you to share our joy as we celebrate the wedding ceremony of Arshad ❤️ Najiya.",
        "LOCATION:Ragamalika Auditorium, Thrissur, Kerala",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsString], { type: "text/calendar;charset=utf-8;" });
      const url = URL.createObjectURL(blob);

      const timeout = setTimeout(() => {
        setInvitationUrl(currentUrl);
        setIcsUrl(url);
      }, 0);

      return () => {
        clearTimeout(timeout);
        URL.revokeObjectURL(url);
      };
    }
  }, []);

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Arshad+%26+Najiya+Wedding&dates=20260913T053000Z/20260913T083000Z&details=Assalamu+Alaikum%2C+We+warmly+invite+you+to+share+our+joy+as+we+celebrate+the+wedding+of+Arshad+%E2%9D%A4%EF%B8%8F+Najiya.&location=Ragamalika+Auditorium%2C+Thrissur%2C+Kerala`;

  const outlookCalendarUrl = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=Arshad+%26+Najiya+Wedding&startdt=2026-09-13T05:30:00Z&enddt=2026-09-13T08:30:00Z&body=Assalamu+Alaikum%2C+We+warmly+invite+you+to+share+our+joy+as+we+celebrate+the+wedding+of+Arshad+%E2%9D%A4%EF%B8%8F+Najiya.&location=Ragamalika+Auditorium%2C+Thrissur%2C+Kerala`;

  // Search query maps url
  const mapsSearchUrl = "https://www.google.com/maps/search/?api=1&query=Ragamalika+Auditorium+Thrissur";
  const mapsDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Ragamalika+Auditorium+Thrissur";

  return (
    <section className="py-20 px-4 md:px-8 bg-white relative overflow-hidden">
      <div className="absolute inset-0 islamic-bg-grid opacity-[0.02] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* 1. Venue Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#FAF9F5] border border-gold-base/20 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden gold-border-glow"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-[#0B2545]/5 flex items-center justify-center mb-6">
                <MapPin className="w-5 h-5 text-gold-base" />
              </div>
              <h3 className="font-cinzel text-xs tracking-[0.2em] text-gold-dark font-bold uppercase mb-2">
                Venue Location
              </h3>
              <h2 className="font-cinzel text-[#002060] text-2xl font-bold tracking-wider uppercase mb-4">
                Ragamalika <br />Auditorium
              </h2>
              <p className="font-poppins text-xs text-[#134074] leading-relaxed mb-6 font-medium">
                Located in Thrissur, Kerala. Join us at the auditorium to bless the couple. Click below to view the map and navigate.
              </p>
            </div>

            <div className="space-y-3 mt-4">
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-gold-base bg-[#002060] text-gold-base font-cinzel text-xs font-semibold uppercase tracking-wider rounded shadow hover:bg-[#0B2545] transition-colors"
              >
                Open Google Maps
              </a>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-gold-base/50 bg-white text-gold-dark font-cinzel text-xs font-semibold uppercase tracking-wider rounded hover:bg-gold-base/10 transition-colors"
              >
                <Navigation size={14} />
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* 2. QR Code Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#FAF9F5] border border-gold-base/20 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-between text-center shadow-xl relative overflow-hidden gold-border-glow"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-[#0B2545]/5 flex items-center justify-center mb-6 mx-auto">
                <QrCode className="w-5 h-5 text-gold-base" />
              </div>
              <h3 className="font-cinzel text-xs tracking-[0.2em] text-gold-dark font-bold uppercase mb-4">
                Scan to Share
              </h3>
              <p className="font-poppins text-xs text-[#134074] leading-relaxed mb-6 font-medium max-w-xs">
                Scan this QR code with your mobile camera to quickly view or share the wedding invitation.
              </p>
            </div>

            {/* QR SVG Frame */}
            <div className="bg-white p-4 border border-gold-base/30 rounded-xl shadow-inner relative flex items-center justify-center mb-4">
              <QRCodeSVG
                value={invitationUrl}
                size={140}
                bgColor="#FFFFFF"
                fgColor="#002060"
                level="M"
                includeMargin={false}
              />
              {/* Gold corners inside the QR holder */}
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-gold-base" />
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-gold-base" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-gold-base" />
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-gold-base" />
            </div>

            <span className="font-cinzel text-[10px] tracking-widest text-[#002060]/60 uppercase mt-2">
              Scan to view invitation
            </span>
          </motion.div>

          {/* 3. Add to Calendar Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#FAF9F5] border border-gold-base/20 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden gold-border-glow"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-[#0B2545]/5 flex items-center justify-center mb-6">
                <CalendarDays className="w-5 h-5 text-gold-base" />
              </div>
              <h3 className="font-cinzel text-xs tracking-[0.2em] text-gold-dark font-bold uppercase mb-2">
                Calendar Event
              </h3>
              <h2 className="font-cinzel text-[#002060] text-2xl font-bold tracking-wider uppercase mb-4">
                Save The <br />Date
              </h2>
              <p className="font-poppins text-xs text-[#134074] leading-relaxed mb-6 font-medium">
                Add this event to your calendar so you don&apos;t miss the celebration. We look forward to seeing you.
              </p>
            </div>

            <div className="space-y-3 mt-4">
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-gold-base/40 bg-white hover:bg-gold-base/10 text-gold-dark font-cinzel text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                <Calendar size={13} className="text-gold-base" />
                Google Calendar
              </a>
              <a
                href={icsUrl}
                download="arshad-najiya-wedding.ics"
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-gold-base/40 bg-white hover:bg-gold-base/10 text-gold-dark font-cinzel text-xs font-semibold uppercase tracking-wider rounded transition-colors ${!icsUrl ? "pointer-events-none opacity-50" : ""}`}
              >
                <Calendar size={13} className="text-gold-base" />
                Apple Calendar
              </a>
              <a
                href={outlookCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-gold-base/40 bg-white hover:bg-gold-base/10 text-gold-dark font-cinzel text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                <Calendar size={13} className="text-gold-base" />
                Outlook Calendar
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
