"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface StickyNavProps {
  isVisible?: boolean;
}

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "COLLECTIONS", href: "/collection" },
  { label: "ABOUT US", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export default function StickyNav({ isVisible = true }: StickyNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: "circOut", delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12 py-5 transition-all duration-500"
      style={{
        backdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
        WebkitBackdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
        background: scrolled
          ? "rgba(5, 5, 5, 0.75)"
          : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <a
        href="/"
        className="text-xl font-black tracking-tighter text-white hover:text-white/80 transition-colors"
      >
        watchnova.
      </a>

      {/* Desktop Nav Links */}
      <nav className="hidden md:flex items-center gap-10">
        {navLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            initial={{ opacity: 0, y: -8 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: "circOut" }}
            className="text-[10px] font-bold tracking-[0.22em] text-white/40 hover:text-white uppercase transition-colors duration-200"
          >
            {link.label}
          </motion.a>
        ))}
      </nav>

      {/* Mobile Hamburger */}
      <button className="flex flex-col gap-1.5 md:hidden">
        <span className="block h-0.5 w-6 bg-white rounded-full" />
        <span className="block h-0.5 w-6 bg-white rounded-full" />
        <span className="block h-0.5 w-4 bg-white ml-auto rounded-full" />
      </button>
    </motion.header>
  );
}
