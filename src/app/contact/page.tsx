"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StickyNav from "@/components/StickyNav";
import { Footer } from "@/components/Footer";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        // Artificial delay for better UX / animation visibility
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 3000);
            }
        } catch (error) {
            console.error("Submission error:", error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <main className="bg-[#050505] min-h-screen text-white font-sans overflow-x-hidden">
            <StickyNav isVisible={true} />

            <section className="relative pt-40 pb-20 px-8 flex flex-col items-center text-center">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-[10px] font-bold tracking-[0.5em] text-[#c8a96e] uppercase mb-6"
                >
                    Concierge
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-8 uppercase"
                >
                    Connect with <span className="italic text-white/40">Excellence.</span>
                </motion.h1>
            </section>

            <section className="max-w-6xl mx-auto px-8 py-20 border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <ContactItem
                        icon={<MapPin className="w-5 h-5 text-[#c8a96e]" />}
                        title="Global Headquarters"
                        content="Rue du Rhône 42, 1204 Geneva, Switzerland"
                        delay={0.3}
                    />
                    <ContactItem
                        icon={<Mail className="w-5 h-5 text-[#c8a96e]" />}
                        title="Digital Concierge"
                        content="contact@watchnova.com"
                        delay={0.4}
                    />
                    <ContactItem
                        icon={<Phone className="w-5 h-5 text-[#c8a96e]" />}
                        title="Private Suite"
                        content="+41 22 555 0192"
                        delay={0.5}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-24 max-w-2xl mx-auto bg-white/5 p-12 rounded-3xl border border-white/10 overflow-hidden relative"
                >
                    <AnimatePresence>
                        {status === "success" && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col items-center justify-center text-center p-8"
                            >
                                <motion.h4
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-3xl font-serif text-[#c8a96e] mb-4"
                                >
                                    Message Received.
                                </motion.h4>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-white/60 font-light max-w-sm"
                                >
                                    Our concierge will contact you shortly to arrange your consultation.
                                </motion.p>
                                <motion.button
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    onClick={() => {
                                        setStatus("idle");
                                        setFormData({ firstName: "", lastName: "", email: "", message: "" });
                                    }}
                                    className="mt-8 text-[10px] uppercase tracking-widest text-[#c8a96e] border border-[#c8a96e]/30 px-6 py-2 hover:bg-[#c8a96e] hover:text-black transition-all"
                                >
                                    Send another request
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <h3 className="text-2xl font-serif mb-8 text-center">Request a Private Consultation</h3>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" required className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-colors text-sm" />
                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-colors text-sm" />
                        </div>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-colors text-sm" />
                        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows={4} required className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-colors text-sm resize-none"></textarea>

                        <div className="relative flex justify-center mt-12">
                            <button
                                type="submit"
                                disabled={status === "loading" || status === "success"}
                                className="w-full py-4 bg-[#c8a96e] text-black font-bold uppercase tracking-widest text-xs hover:bg-[#d4b982] transition-all disabled:opacity-50"
                            >
                                {status === "loading" ? "Processing..." : "Submit Request"}
                            </button>

                            {/* Animated Plane */}
                            <AnimatePresence>
                                {(status === "loading" || status === "success" || status === "error") && (
                                    <motion.div
                                        initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.8 }}
                                        animate={
                                            status === "success"
                                                ? {
                                                    x: [0, 150, 400],
                                                    y: [0, -200, -500],
                                                    rotate: [-10, -45, -90],
                                                    scale: [1, 1.2, 0.5],
                                                    opacity: [1, 1, 0]
                                                }
                                                : status === "error"
                                                    ? {
                                                        x: [0, 10, -10, 10, 0],
                                                        y: [0, 0, 0, 0, 300],
                                                        rotate: [0, 15, -15, 15, 120],
                                                        opacity: [1, 1, 1, 1, 0],
                                                        scale: [1, 1, 1, 1, 0.5]
                                                    }
                                                    : { opacity: 1, scale: 1 }
                                        }
                                        exit={{ opacity: 0 }}
                                        transition={{
                                            duration: status === "success" ? 2.5 : 1.5,
                                            ease: status === "success" ? "easeOut" : "easeIn"
                                        }}
                                        className="absolute pointer-events-none z-[60]"
                                        style={{ bottom: "60px" }}
                                    >
                                        <Send
                                            size={28}
                                            className={status === "error" ? "text-red-500" : "text-[#c8a96e]"}
                                            fill="currentColor"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {status === "error" && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-center text-[10px] mt-4 uppercase tracking-[0.2em]"
                            >
                                Transmission interrupted. Please retry.
                            </motion.p>
                        )}
                    </form>
                </motion.div>
            </section>

            <Footer />
        </main>
    );
}

function ContactItem({ icon, title, content, delay }: { icon: React.ReactNode; title: string; content: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            className="flex flex-col items-center text-center p-8 bg-white/[0.02] border border-white/5 rounded-2xl"
        >
            <div className="mb-6 p-4 bg-white/5 rounded-full">{icon}</div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-3">{title}</h4>
            <p className="text-sm font-light text-white">{content}</p>
        </motion.div>
    );
}
