"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import WatchScrollSequence from "@/components/WatchScrollSequence";
import IntroFilm from "@/components/IntroFilm";
import { MinimalistHero } from "@/components/MinimalistHero";
import { MagneticText } from "@/components/MagneticText";
import ParallaxHeading from "@/components/ParallaxHeading";
import { Footer } from "@/components/Footer";
import StickyNav from "@/components/StickyNav";
import { ArrowRight, ChevronDown, Instagram, Twitter, Facebook } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

export default function Home() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasPlayed = sessionStorage.getItem("watchnova_intro_played");
      if (hasPlayed === "true") {
        setIsVideoPlaying(false);
        setShowContent(true);
      } else {
        setIsVideoPlaying(true);
      }
      setIsInitializing(false);
    }
  }, []);

  const precisionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: precisionRef,
    offset: ["start end", "end start"]
  });

  // Watch transformations: Start centered and large, then move left
  const watchX = useTransform(scrollYProgress, [0.3, 0.6], ["0%", "-25%"]);
  const watchScale = useTransform(scrollYProgress, [0.3, 0.6], [1.1, 0.9]);
  const watchOpacity = useTransform(scrollYProgress, [0.2, 0.3, 0.8, 0.9], [0, 1, 1, 0]);

  // Text transformations: Reveal as the watch moves left
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const textX = useTransform(scrollYProgress, [0.5, 0.7], [100, 0]);

  // Disable scroll when video is playing
  useEffect(() => {
    if (isVideoPlaying || isInitializing) {
      document.body.style.overflow = "hidden";
    } else {
      // Small delay to ensure cross-fade finishes before enabling scroll
      const timer = setTimeout(() => {
        document.body.style.overflow = "auto";
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isVideoPlaying, isInitializing]);

  const handleVideoEnd = () => {
    setIsVideoPlaying(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("watchnova_intro_played", "true");
    }
    // Trigger content reveal after a tiny buffer for the fade
    setTimeout(() => setShowContent(true), 100);
  };

  const heroData = {
    logoText: "WATCHNOVA",
    navLinks: [
      { label: "HOME", href: "/" },
      { label: "COLLECTIONS", href: "/collection" },
      { label: "ABOUT US", href: "/about" },
      { label: "CONTACT", href: "/contact" }
    ],
    mainText: "WatchNova represents the pinnacle of horological engineering. Bridging timeless heritage with futuristic precision, every timepiece is a curated masterpiece.",
    secondaryText: "Designed for those who command time rather than merely track it. Our collections merge architectural boldness with micro-mechanical poetry, defining a new era of wrist wear.",
    // imageSrc: "/images/hero-man-transparent.png",
    imageSrc: "/images/hero-man-transparent.png",
    imageAlt: "Man with Luxury Watch",
    overlayText: {
      part1: "WATCH",
      part2: "NOVA"
    },
    socialLinks: [
      { icon: Instagram, href: "#" },
      { icon: Twitter, href: "#" },
      { icon: Facebook, href: "#" }
    ],
    locationText: "GENEVA, SWITZERLAND"
  };

  const navVisible = !isInitializing && !isVideoPlaying;

  return (
    <main className="relative bg-[#050505] min-h-screen">
      {/* Cinematic Intro Video */}
      {!isInitializing && <IntroFilm isVisible={isVideoPlaying} onEnded={handleVideoEnd} />}

      {/* Sticky Navbar — always on top, fades in after intro */}
      <StickyNav isVisible={navVisible} />

      {/* Main Content Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: navVisible ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className={isVideoPlaying || isInitializing ? "pointer-events-none h-screen overflow-hidden" : ""}
      >
        {/* Minimalist Hero Section — pass showNav=false so it hides its own header */}
        <MinimalistHero {...heroData} isVisible={navVisible} />

        {/* Magnetic Interaction & Scrollytelling Section */}
        <section ref={precisionRef} className="relative bg-[#050505] z-20 border-y border-white/5 min-h-[250vh]">
          <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Introductory Text */}
            <motion.div
              style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
              className="flex flex-col items-center z-10"
            >
              <div className="mb-12 text-[10px] uppercase tracking-[0.6em] text-white/30">
                Interactive Experience
              </div>
              <MagneticText text="PRECISION" hoverText="EXPLORE" />
              <p className="mt-12 text-white/40 font-light tracking-[0.2em] text-xs uppercase">
                Hover to unveil the heart of excellence
              </p>
            </motion.div>

            {/* Scrollytelling Watch Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full max-w-7xl px-8 flex items-center justify-center relative h-full">
                {/* Watch Image */}
                <motion.div
                  style={{ x: watchX, scale: watchScale, opacity: watchOpacity }}
                  className="w-full md:w-1/2 flex justify-center relative z-10"
                >
                  <div className="absolute inset-0 bg-yellow-500/5 blur-[120px] rounded-full opacity-50" />
                  <img
                    src="/images/yacht-master-ii.png"
                    alt="Rolex Yacht-Master II"
                    className="w-full h-auto max-h-[70vh] object-contain relative z-10 drop-shadow-2xl"
                    style={{
                      filter: "brightness(1.1) contrast(1.05) drop-shadow(0px 20px 40px rgba(0,0,0,0.5))"
                    }}
                  />
                </motion.div>

                {/* Narrative Text */}
                <motion.div
                  style={{ opacity: textOpacity, x: textX }}
                  className="absolute right-0 w-full md:w-1/2 flex flex-col items-start text-left pl-12 lg:pl-24 pointer-events-auto"
                >
                  <span className="text-[10px] uppercase tracking-[0.6em] text-[#FFD700] mb-6">
                    Horological Masterpiece
                  </span>
                  <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter leading-[0.9] uppercase">
                    ENGINEERING <br />
                    <span className="text-white/40 italic">THE INFINITE.</span>
                  </h3>
                  <p className="text-lg text-white/50 leading-relaxed font-light max-w-md">
                    The Yacht-Master II is a masterpiece of technical complexity.
                    Featuring a programmable countdown with a mechanical memory,
                    it is the only chronograph in the world to synchronize with the
                    precise starting sequence of a regatta.
                  </p>
                  <div className="mt-12 h-[1px] w-24 bg-gradient-to-r from-[#FFD700] to-transparent" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Cinematic Parallax Narrative */}
        <section className="relative bg-[#050505] z-10 py-20 overflow-hidden">
          <ParallaxHeading text="A LEGACY OF LUXURY" direction="left-to-right" color="silver" />
          <ParallaxHeading text="WORN ON THE WRIST" direction="right-to-left" color="silver" />
        </section>

        {/* The Sequence Component */}
        <WatchScrollSequence frameCount={240} containerHeight="400vh" />

        {/* Floating Call to Action */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 bg-[#050505] z-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-semibold mb-8 tracking-tight text-white">
              The WatchNova Standard
            </h2>
            <p className="text-xl text-white/50 mb-12 leading-relaxed font-light text-center">
              Every component of a WatchNova timepiece is engineered for absolute performance.
              From the aerospace-grade casing to the microscopic precision of the movement,
              it is a testament to endurance and uncompromising aesthetic perfection.
            </p>
            <Link href="/collection" className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-medium transition-all hover:bg-white/90">
              Explore Collections
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>


        {/* Footer */}
        <Footer />
      </motion.div>
    </main>
  );
}
