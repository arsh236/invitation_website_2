"use client";

import { useState, useEffect } from "react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MusicPlayerProps {
  isOpened: boolean;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

export default function MusicPlayer({ isOpened, audioRef }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // If the invitation is opened, try to play the music automatically
    if (isOpened && audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.warn("Autoplay failed or audio not loaded yet:", error);
          // Standard modern browser restriction or missing file
          setHasError(true);
        });
    }
  }, [isOpened, audioRef]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch((err) => {
          console.error("Failed to play audio:", err);
          setHasError(true);
        });
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!isOpened) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-primary-dark/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-base/30 text-gold-base text-[10px] uppercase tracking-wider font-cinzel font-medium flex items-center gap-1.5 shadow-lg pointer-events-none"
          >
            <span className="flex gap-0.5 items-end h-3">
              <span className="w-0.5 bg-gold-base animate-[bounce_0.8s_infinite_100ms] h-2"></span>
              <span className="w-0.5 bg-gold-base animate-[bounce_0.8s_infinite_300ms] h-3"></span>
              <span className="w-0.5 bg-gold-base animate-[bounce_0.8s_infinite_200ms] h-1.5"></span>
              <span className="w-0.5 bg-gold-base animate-[bounce_0.8s_infinite_400ms] h-2.5"></span>
            </span>
            Playing Nasheed
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-2">
        {/* Play/Pause Button */}
        <motion.button
          onClick={togglePlay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full blue-gradient-bg border-2 border-gold-base flex items-center justify-center text-gold-base shadow-xl cursor-pointer hover:border-gold-light focus:outline-none focus:ring-2 focus:ring-gold-base/50 relative overflow-hidden"
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
        >
          {/* Subtle gold rotation glow */}
          <div className="absolute inset-0 bg-radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)" />
          {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
        </motion.button>

        {/* Mute/Unmute Button */}
        <motion.button
          onClick={toggleMute}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-primary-dark border-2 border-gold-base/50 flex items-center justify-center text-gold-base/80 shadow-xl cursor-pointer hover:border-gold-base focus:outline-none"
          aria-label={isMuted ? "Unmute Music" : "Mute Music"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </motion.button>
      </div>

      {hasError && (
        <div className="absolute bottom-14 left-0 w-48 text-[9px] text-cream-light/60 bg-red-950/80 backdrop-blur-sm border border-red-900 px-2 py-1 rounded">
          Please add a music track to <strong>public/music/wedding.mp3</strong>
        </div>
      )}
    </div>
  );
}
