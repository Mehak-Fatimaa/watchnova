"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MinimalistHeroProps {
  logoText: string;
  navLinks: { label: string; href: string }[];
  mainText: string;
  readMoreLink?: string;
  imageSrc: string;
  imageAlt: string;
  overlayText: {
    part1: string;
    part2: string;
  };
  socialLinks: { icon: LucideIcon; href: string }[];
  locationText: string;
  className?: string;
  isVisible?: boolean;
  secondaryText?: string;
}

const NavLink = ({ href, children, index }: { href: string; children: React.ReactNode; index: number }) => (
  <motion.a
    href={href}
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.3 + index * 0.1, ease: "circOut" }}
    className="text-[10px] font-bold tracking-[0.2em] text-white/40 transition-colors hover:text-white uppercase"
  >
    {children}
  </motion.a>
);

export const MinimalistHero = ({
  logoText,
  navLinks,
  mainText,
  readMoreLink,
  imageSrc,
  imageAlt,
  overlayText,
  socialLinks,
  locationText,
  className,
  isVisible = true,
  secondaryText,
}: MinimalistHeroProps) => {

  // Staggered letter animation for the big heading
  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: 90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        delay: 1.0 + i * 0.05,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const word1 = overlayText.part1.toLowerCase();
  const word2 = overlayText.part2.toLowerCase();

  return (
    <div
      className={cn(
        'relative flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-[#050505] p-8 font-sans md:p-12',
        className
      )}
    >
      {/* Subtle radial glow behind the circle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)',
        }}
      />

      {/* Spacer — same height as the header row was, preserves flex layout */}
      <div className="z-30 flex w-full max-w-7xl items-center justify-between opacity-0 pointer-events-none select-none" aria-hidden="true">
        <span className="text-2xl font-black tracking-tighter">watchnova.</span>
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <span key={link.label} className="text-[10px] font-bold tracking-[0.2em] uppercase">{link.label}</span>
          ))}
        </div>
        <span className="flex flex-col space-y-1.5 md:hidden">
          <span className="block h-0.5 w-6 bg-white" />
          <span className="block h-0.5 w-6 bg-white" />
          <span className="block h-0.5 w-4 bg-white ml-auto" />
        </span>
      </div>

      {/* Main Content Area */}
      <div className="relative flex w-full max-w-7xl flex-grow items-center justify-between">

        {/* Left Column: Description */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(10px)" }}
          transition={{ duration: 1.2, delay: 1.2, ease: "circOut" }}
          className="z-20 w-1/3"
        >
          <div className="flex flex-col space-y-6">
            <p className="text-sm leading-relaxed text-white/60 font-medium">
              {mainText}
            </p>
            {secondaryText && (
              <p className="text-sm leading-relaxed text-white/40 font-light">
                {secondaryText}
              </p>
            )}
          </div>
          {readMoreLink && (
            <motion.a
              href={readMoreLink}
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 1.8, ease: "circOut" }}
              className="mt-8 inline-block text-sm font-bold text-white underline decoration-2 underline-offset-4"
            >
              Read More
            </motion.a>
          )}
        </motion.div>

        {/* Center: Image & Circle */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Outer ring */}
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -90 }}
            animate={isVisible ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0, opacity: 0, rotate: -90 }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="absolute h-[380px] w-[380px] rounded-full border border-white/[0.04] md:h-[490px] md:w-[490px] lg:h-[550px] lg:w-[550px] z-0"
          />
          {/* Filled circle */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isVisible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
            className="h-[350px] w-[350px] rounded-full bg-white/[0.06] md:h-[450px] md:w-[450px] lg:h-[500px] lg:w-[500px] z-0"
          />
          {/* Image with float animation */}
          <motion.img
            src={imageSrc}
            alt={imageAlt}
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={isVisible
              ? { opacity: 1, y: [0, -8, 0], scale: 1 }
              : { opacity: 0, y: 60, scale: 0.95 }
            }
            transition={isVisible
              ? {
                opacity: { duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 },
                scale: { duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 },
                y: {
                  duration: 1.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.5,
                  // After initial entrance, loop a subtle float
                  repeat: Infinity,
                  repeatType: "reverse" as const,
                  repeatDelay: 0.5,
                  // duration: 4,
                },
              }
              : { duration: 0.5 }
            }
            className="absolute z-10 h-[85vh] md:h-[95vh] lg:h-[105vh] max-w-none object-contain"
          />


        </div>



        {/* Right Column: Large Text — letter-by-letter 3D reveal */}
        <div className="z-20 w-1/3 flex justify-end" style={{ perspective: "600px" }}>
          <h1 className="flex flex-col items-end text-[80px] md:text-[100px] lg:text-[120px] font-black text-white tracking-tighter text-right">
            {/* First word */}
            <span className="inline-flex overflow-hidden leading-[0.85] pb-3 pt-2">
              {word1.split("").map((letter, i) => (
                <motion.span
                  key={`w1-${i}`}
                  custom={i}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ transformOrigin: "bottom" }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            {/* Second word with period */}
            <span className="relative flex items-end mt-4">
              <span className="inline-flex overflow-hidden leading-[0.85] pb-3 pt-2">
                {word2.split("").map((letter, i) => (
                  <motion.span
                    key={`w2-${i}`}
                    custom={i + word1.length}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    variants={letterVariants}
                    className="inline-block"
                    style={{ transformOrigin: "bottom" }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={isVisible ? { opacity: 0.2, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.5, delay: 1.8, ease: "backOut" }}
                className="absolute left-full bottom-[4%] text-white leading-[0.75]"
              >
                .
              </motion.span>
            </span>
          </h1>
        </div>

      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1, y: [0, 8, 0] } : { opacity: 0 }}
        transition={{
          opacity: { duration: 1, delay: 2.5 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="z-30 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] font-bold tracking-[0.3em] text-white/20 uppercase">Scroll</span>
        <div className="w-[1px] h-6 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </div>
  );
};
