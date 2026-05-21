"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Footer } from "@/components/Footer";
import CrossedMarquee from "@/components/CrossedMarquee";
import StickyNav from "@/components/StickyNav";

const products = [
  {
    id: 1,
    name: "Air-King",
    category: "Aviation Series",
    price: "$7,450",
    image: "/images/air-king.png",
    description: "A tribute to the pioneers of flight, celebrating the golden age of aviation with an Oystersteel case and a highly legible dial.",
    color: "#0f1211",
    isCustomDetail: true,
    details: [
      {
        heading: "Aviation Heritage",
        text: "Features a distinctive black dial with large 3, 6, and 9 numerals and a prominent minute scale for navigational time readings."
      },
      {
        heading: "Oystersteel Armour",
        text: "Crafted from 904L Oystersteel alloy, offering unparalleled corrosion resistance and a beautiful mirror-like luster when polished."
      }
    ]
  },
  {
    id: 2,
    name: "Submariner Date",
    category: "Dive Series",
    price: "$15,600",
    image: "/images/Untitled.png",
    description: "The reference among divers’ watches, combining oystersteel and 18 ct yellow gold with a vibrant royal blue dial.",
    color: "#0c1524",
    isCustomDetail: true,
    details: [
      {
        heading: "Rolesor Union",
        text: "A beautiful harmony of Oystersteel and 18 ct yellow gold, bringing together robust resilience and prestigious luster."
      },
      {
        heading: "Cerulean Cerachrom Bezel",
        text: "Unidirectional rotatable bezel with a royal blue ceramic insert, featuring gold-coated graduations for ultimate underwater legibility."
      }
    ]
  },
  {
    id: 3,
    name: "Yacht-Master II",
    category: "Regatta Chronometer",
    price: "$43,500",
    image: "/images/yacht-master-ii.png",
    description: "The ultimate regatta chronograph, crafted in 18 ct yellow gold and featuring a programmable countdown with mechanical memory.",
    color: "#1d1814",
    isCustomDetail: true,
    details: [
      {
        heading: "Regatta Countdown",
        text: "Equipped with a unique programmable countdown that can be synchronized on the fly, essential for professional regatta starts."
      },
      {
        heading: "Ring Command Bezel",
        text: "A revolutionary mechanical interface where the rotatable bezel operates in tandem with the internal movement."
      }
    ]
  },
  {
    id: 4,
    name: "Yacht-Master 42",
    category: "Regatta Chronometer",
    price: "$28,300",
    image: "/images/yacht-master.png",
    description: "The watch of the open seas, combining the nobility of 18 ct yellow gold with the resilience of the Oysterflex elastomer strap.",
    color: "#141416",
    isCustomDetail: true,
    details: [
      {
        heading: "Oysterflex Innovation",
        text: "A perfect symbiosis of luxury and resilience, matching 18 ct yellow gold with a high-performance elastomer strap."
      },
      {
        heading: "Cerachrom Bezel",
        text: "Bidirectional rotatable bezel featuring a matte black insert with polished, raised numerals and graduations."
      }
    ]
  }
];

interface CardProps {
  product: typeof products[0] & {
    isCustomDetail?: boolean;
    details?: { heading: string; text: string }[];
  };
  index: number;
  progress: MotionValue<number>;
  totalCards: number;
}

const StackCard = ({ product, index, progress, totalCards }: CardProps) => {
  // Each card scales down and moves up slightly as the NEXT card covers it.
  // Card 0 animates when progress goes from 0 to 0.33
  // Card 1 animates when progress goes from 0.33 to 0.66

  const step = 1 / totalCards;
  const startAnim = index * step;
  const endAnim = startAnim + step;

  // The card starts offscreen (y: 100vh) unless it's the first card
  const yEnterRange = [startAnim - step, startAnim];
  const yEnterValues = index === 0 ? ["0vh", "0vh"] : ["100vh", "0vh"];
  const y = useTransform(progress, yEnterRange, yEnterValues);

  // When the next card comes up, this card scales down and moves up
  const scaleRange = [startAnim, endAnim];
  const scaleValues = [1, 0.92];
  const scale = useTransform(progress, scaleRange, scaleValues);

  const yPushRange = [startAnim, endAnim];
  // We use useTransform again to map the push back effect. 
  // Since we already mapped y for entrance, we can map an inner div for the push back.
  const yPush = useTransform(progress, yPushRange, ["0px", "-30px"]);
  const opacity = useTransform(progress, scaleRange, [1, 0.5]);

  return (
    <motion.div
      style={{ y, zIndex: index + 1 }}
      className="absolute inset-0 flex items-center justify-center p-4"
    >
      <motion.div
        style={{ scale, y: yPush, backgroundColor: product.color, opacity: index === totalCards - 1 ? 1 : opacity }}
        className="relative w-full max-w-[800px] h-[500px] md:h-[600px] rounded-[24px] border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between p-8 md:p-12"
      >
        {/* Text Content */}
        <div className="flex flex-col space-y-4 w-full md:w-1/2 z-10 pr-0 md:pr-4">
          <div className="space-y-1">
            <span className="text-[9px] text-white/40 tracking-[0.35em] uppercase font-bold">
              {product.category}
            </span>
            <h3 className="text-4xl font-serif font-semibold tracking-tight text-white leading-tight">
              {product.name}
            </h3>
          </div>

          {product.isCustomDetail && product.details ? (
            <div className="space-y-5 mt-2">
              {product.details.map((detail, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-amber-400/90">
                    {detail.heading}
                  </h4>
                  <p className="text-white/60 text-[13px] leading-relaxed font-light">
                    {detail.text}
                  </p>
                </div>
              ))}

              <div className="flex items-baseline gap-3 pt-3 border-t border-white/5">
                <span className="text-[9px] text-white/30 tracking-widest uppercase font-semibold">Value</span>
                <div className="text-2xl font-serif font-light text-amber-100">{product.price}</div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-white/50 text-base leading-relaxed font-light mt-2">
                {product.description}
              </p>
              <div className="text-2xl font-light text-white mt-4">{product.price}</div>

              <button className="mt-8 group flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white text-white hover:text-black rounded-full font-medium transition-all w-max">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-sm">Reserve Now</span>
              </button>
            </>
          )}
        </div>

        {/* Image Container */}
        <div className="w-full md:w-1/2 h-[200px] md:h-full relative mt-8 md:mt-0 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/5 rounded-full blur-3xl" />
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-auto h-[120%] max-h-[400px] object-contain drop-shadow-2xl relative z-10"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function CollectionPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-[#050505] min-h-screen font-sans text-white">
      {/* Sticky Navbar */}
      <StickyNav isVisible={true} />

      {/* Hero Title Area - Redesigned to full-bleed hero video with text overlay */}
      <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden flex items-center">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            src="/video/classic-watches-sky-dweller-cover-autoplay.webm"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Subtle premium dark overlays for high text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent md:from-black/80 md:via-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/30" />
        </div>

        {/* Overlay Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-8 md:px-12 flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] text-[#c8a96e] uppercase mb-4 block">
              The Sky-Dweller Journey
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-bold text-white leading-[1.1] tracking-tight drop-shadow-[0_2px_15px_rgba(0,0,0,0.4)]">
              Our Best <span className="text-[#c8a96e]">Luxury</span><br />
              Watch Collection<br />
              For You
            </h1>
            <p className="mt-6 text-white/50 text-xs md:text-sm font-semibold tracking-widest uppercase max-w-md">
              Experience the pinnacle of Swiss precision & timeless design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stacking Cards Scroll Section */}
      <div ref={containerRef} className="relative w-full h-[400vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {products.map((product, index) => (
            <StackCard
              key={product.id}
              product={product}
              index={index}
              progress={scrollYProgress}
              totalCards={products.length}
            />
          ))}
        </div>
      </div>

      <CrossedMarquee />

      <ScrollHorizontal />

      <Footer />
    </main>
  );
}

const horizontalItems = [
  {
    id: 1,
    color: "#d4af37",
    label: "Timeless Elegance",
    image: "/images/w1.png",
    subtitle: "Classic Masterpiece",
    description: "A testament to enduring design. The classic silhouette is refined for the modern era, featuring precise mechanical movements and an unyielding commitment to luxury."
  },
  {
    id: 2,
    color: "#3b82f6",
    label: "Ocean Voyager",
    image: "/images/w2.png",
    subtitle: "Deep Sea Heritage",
    description: "Built for the depths. This exceptional timepiece marries rugged durability with sophisticated aesthetics, ensuring performance whether at the surface or exploring the abyss."
  },
  {
    id: 3,
    color: "#f43f5e",
    label: "Aviation Pioneer",
    image: "/images/w3.png",
    subtitle: "Skyward Bound",
    description: "Inspired by the pioneers of the sky. Features highly legible dials and robust construction, designed to meet the rigorous demands of professional pilots and adventurers alike."
  },
  {
    id: 4,
    color: "#10b981",
    label: "Racing Precision",
    image: "/images/w4.png",
    subtitle: "Motorsport Legacy",
    description: "Engineered for speed and accuracy. The ultimate tool for those who measure time in fractions of a second, combining high-octane performance with striking design elements."
  },
  {
    id: 5,
    color: "#a855f7",
    label: "Astral Journey",
    image: "/images/w5.png",
    subtitle: "Cosmic Innovation",
    description: "Pushing the boundaries of horology. An avant-garde creation that brings celestial beauty to the wrist, utilizing cutting-edge materials and revolutionary watchmaking techniques."
  },
];

const ITEM_WIDTH = 400;
const GAP = 30;

function ScrollHorizontal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const totalDistance = (horizontalItems.length - 1) * (ITEM_WIDTH + GAP);
  const x = useTransform(scrollYProgress, [0, 1], [0, -totalDistance]);

  return (
    <div id="horizontal-vault" className="w-full relative overflow-visible py-24 bg-[#050505]">
      <section className="intro-section h-[35vh] flex flex-col justify-end items-center text-center pb-12 px-4">
        <span className="text-[10px] font-bold tracking-[0.4em] text-[#c8a96e] uppercase mb-3 block">
          Curated Heritage Vault
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-semibold text-white uppercase tracking-tight">
          The Mastery Gallery
        </h2>
        <p className="text-white/40 text-xs tracking-widest mt-3 uppercase font-mono">
          Explore iconic horological masterworks horizontally
        </p>
      </section>

      <div ref={containerRef} className="scroll-container h-[300vh] relative">
        <div className="sticky-wrapper sticky top-0 h-screen w-[400px] mx-auto flex items-center justify-start overflow-visible">
          <motion.div className="gallery flex gap-[30px] will-change-transform" style={{ x }}>
            {horizontalItems.map((item) => (
              <div
                key={item.id}
                className="gallery-item flex-shrink-0 w-[400px] h-[560px] rounded-[24px] relative overflow-hidden bg-[#0a0a0f] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] group flex flex-col justify-between p-8 transition-all hover:border-white/30"
                style={{ "--item-color": item.color } as React.CSSProperties}
              >
                {/* Background Glow / Gradient */}
                <div
                  className="absolute inset-0 opacity-25 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 30%, ${item.color}, transparent 70%)`
                  }}
                />

                {/* Top Number / Badge */}
                <div className="flex justify-between items-center z-10 relative">
                  <span className="font-mono text-xs tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                    0{item.id}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_12px_2px]" style={{ backgroundColor: item.color, boxShadow: `0 0 12px ${item.color}` }} />
                </div>

                {/* Image Container */}
                <div className="relative flex-1 flex items-center justify-center my-4 z-10 overflow-hidden rounded-xl">
                  {item.image.endsWith(".jpg") ? (
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700 ease-out absolute inset-0"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.label}
                      className="max-h-[260px] w-auto object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] group-hover:scale-110 transition-transform duration-700 ease-out relative z-10"
                    />
                  )}
                </div>

                {/* Bottom Content */}
                <div className="z-10 relative pt-4 border-t border-white/5 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#c8a96e] block mb-1 font-medium">
                    {item.subtitle}
                  </span>
                  <h3 className="text-2xl font-serif font-semibold text-white tracking-tight">
                    {item.label}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed font-light mt-2 line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (max-width: 600px) {
          .sticky-wrapper {
            width: 280px !important;
          }
          .gallery {
            gap: 15px !important;
          }
          .gallery-item {
            width: 280px !important;
            height: 420px !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .gallery {
            transform: none !important;
          }
          .scroll-container {
            height: auto !important;
          }
          .sticky-wrapper {
            position: relative !important;
            height: auto !important;
            width: 100% !important;
            overflow-x: auto !important;
            padding: 50px 0 !important;
          }
        }
      `}} />
    </div>
  );
}

