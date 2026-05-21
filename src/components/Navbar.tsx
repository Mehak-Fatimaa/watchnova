"use client";

import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "circOut", delay: 0.5 }}
      className="fixed top-0 left-0 w-full z-[80] px-8 py-6 flex justify-between items-center bg-transparent backdrop-blur-sm"
    >
      <div className="text-xl font-bold tracking-tighter text-white">
        CHRONOS <span className="font-light opacity-50">ELITE</span>
      </div>

      <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-medium text-white/70">
        <a href="/" className="hover:text-white transition-colors">Home</a>
        <a href="/collection" className="hover:text-white transition-colors">Collections</a>
        <a href="/about" className="hover:text-white transition-colors">About Us</a>
        <a href="/contact" className="hover:text-white transition-colors">Contact</a>
      </div>

      <button className="px-5 py-2 border border-white/20 rounded-full text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
        Discover
      </button>
    </motion.nav>
  );
};

export default Navbar;
