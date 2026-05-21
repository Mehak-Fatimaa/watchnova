"use client";

import React from "react";
import { motion } from "framer-motion";
import StickyNav from "@/components/StickyNav";
import { Footer } from "@/components/Footer";
import { Testimonials } from "@/components/Testimonials";

export default function AboutPage() {
    return (
        <main className="bg-[#050505] min-h-screen text-white font-sans overflow-x-hidden">
            <StickyNav isVisible={true} />

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-8 flex flex-col items-center text-center">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-[10px] font-bold tracking-[0.5em] text-[#c8a96e] uppercase mb-6"
                >
                    Our Heritage
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-8"
                >
                    DEFINING <span className="italic text-white/40">TIME</span> SINCE <br />
                    THE DAWN OF <span className="text-[#c8a96e]">PRECISION.</span>
                </motion.h1>
            </section>

            {/* Story Section */}
            <section className="max-w-4xl mx-auto px-8 py-20 border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-xl font-serif mb-6 text-white">The WatchNova Philosophy</h3>
                        <p className="text-white/50 leading-relaxed font-light">
                            At WatchNova, we believe that a timekeeper is more than just a tool—it's a mechanical soul.
                            Founded in Geneva, our atelier has spent decades perfecting the harmony between
                            micro-engineering and architectural design.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center"
                    >
                        <p className="text-white/40 leading-relaxed font-light italic border-l border-amber-500/30 pl-6">
                            "We don't build watches for those who merely watch time pass. We build them for those who lead it."
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Section */}
            <Testimonials />

            <Footer />
        </main>
    );
}
