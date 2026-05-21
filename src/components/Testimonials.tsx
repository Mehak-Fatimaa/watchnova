"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Alexander Vance",
        role: "Collector",
        content: "The attention to detail is simply unparalleled. It's not just a watch; it's a statement of engineering and artistic vision.",
        location: "Zurich, Switzerland"
    },
    {
        name: "Sarah Laurent",
        role: "Horological Expert",
        content: "A true masterpiece on the wrist. The weight, the balance, and the precision are exactly what I expected from WatchNova.",
        location: "Paris, France"
    },
    {
        name: "James Morales",
        role: "Architect",
        content: "The transition between heritage and modern design in their collections is what sold me. It perfectly matches my aesthetic.",
        location: "New York, USA"
    }
];

export const Testimonials = () => {
    return (
        <section className="py-32 px-8 bg-[#050505] relative overflow-hidden">
            {/* Background Decorative element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-amber-500/5 blur-[120px] rounded-full" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[10px] font-bold tracking-[0.5em] text-[#c8a96e] uppercase mb-4 block"
                    >
                        Voice of Excellence
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-6"
                    >
                        TRUSTED BY <span className="italic text-white/40">CONNOISSEURS</span>
                    </motion.h2>
                    <div className="w-24 h-[1px] bg-amber-500/30 mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="group relative p-10 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-all duration-500"
                        >
                            <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Quote size={40} className="text-white" />
                            </div>

                            <div className="flex flex-col h-full">
                                <p className="text-white/60 leading-relaxed font-light italic mb-10 text-lg">
                                    "{t.content}"
                                </p>

                                <div className="mt-auto">
                                    <h4 className="text-white font-medium tracking-wide mb-1">
                                        {t.name}
                                    </h4>
                                    <p className="text-[10px] text-[#c8a96e] uppercase tracking-[0.2em]">
                                        {t.role} — {t.location}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
