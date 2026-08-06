"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";

// Import custom luxury invitation components
import OpeningScreen from "@/components/OpeningScreen";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import CoupleDetails from "@/components/CoupleDetails";
import InvitationCard from "@/components/InvitationCard";
import Timeline from "@/components/Timeline";
import VenueMap from "@/components/VenueMap";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize the audio element client-side to prevent SSR issues
  useEffect(() => {
    audioRef.current = new Audio("/music/wedding.mp3");
    audioRef.current.loop = true;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  return (
    <main className="relative min-h-screen bg-[#F8F7F2]">
      {/* Cinematic Opening Screen */}
      <AnimatePresence>
        {!isOpened && (
          <OpeningScreen key="opening-screen" onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      {/* Main Premium Invitation content */}
      <div 
        className={`w-full transition-all duration-1000 ${
          isOpened ? "opacity-100 filter-none" : "opacity-0 blur-md pointer-events-none max-h-screen overflow-hidden"
        }`}
      >
        {isOpened && (
          <>
            {/* 1. Hero Section (Bismillah, Names, Falling Petals) */}
            <Hero />

            {/* 2. Countdown Timer Card Board */}
            <Countdown />

            {/* 3. Groom & Bride Symmetrical Address Columns */}
            <CoupleDetails />

            {/* 4. Realistic Digital Invitation Card (White paper, gold border, blue floral corners) */}
            <InvitationCard />

            {/* 5. Schedule Details & Timeline */}
            <Timeline />

            {/* 6. Venue Google Maps navigation, scan QR Code, add to calendar */}
            <VenueMap />

            {/* 7. Hashtag, love wishes, floating WhatsApp share button */}
            <Footer />
          </>
        )}
      </div>

      {/* Global Music Controller Player */}
      <MusicPlayer isOpened={isOpened} audioRef={audioRef} />
    </main>
  );
}
