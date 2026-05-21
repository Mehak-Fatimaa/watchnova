"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";

interface IntroFilmProps {
  onEnded: () => void;
  isVisible: boolean;
}

const IntroFilm: React.FC<IntroFilmProps> = ({ onEnded, isVisible }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const startVideo = () => {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setNeedsInteraction(false);
      }).catch((error) => {
        console.error("Video playback failed:", error);
        setNeedsInteraction(true);
      });
    }
  };

  useEffect(() => {
    if (isVisible) {
      setHasEnded(false);
      startVideo();
    }
  }, [isVisible]);

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.currentTime >= 21 && !hasEnded) {
      setHasEnded(true);
      videoRef.current.pause();
      onEnded();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center overflow-hidden"
        >
          <video
            ref={videoRef}
            src="/video/intro.mp4"
            className="w-full h-full object-cover"
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onEnded={onEnded}
            style={{ filter: "brightness(1.1)" }}
          />

          {/* Interaction Overlay for Autoplay Policy */}
          <AnimatePresence>
            {needsInteraction && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-[110] bg-[#050505]/80 backdrop-blur-md flex flex-col items-center justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startVideo}
                  className="flex flex-col items-center gap-6 group"
                >
                  <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center transition-all group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <Play size={32} fill="currentColor" />
                  </div>
                  <span className="text-sm uppercase tracking-[0.4em] font-light text-white/70 group-hover:text-white transition-colors">
                    Enter Experience
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroFilm;

