"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxHeadingProps {
  text: string;
  direction?: "left-to-right" | "right-to-left";
  className?: string;
  color?: string;
}

const ParallaxHeading: React.FC<ParallaxHeadingProps> = ({
  text,
  direction = "left-to-right",
  className = "",
  color,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xRange = direction === "left-to-right" ? ["-20%", "20%"] : ["20%", "-20%"];
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="h-[25vh] md:h-[40vh] flex items-center justify-center overflow-hidden w-full relative">
      <motion.div
        className={`font-playfair font-black tracking-[-0.05em] leading-[0.9] uppercase whitespace-nowrap ${className}`}
        style={{
          fontSize: "clamp(3rem, 12vw, 10rem)",
          x,
          opacity,
          color: (color === "gold" || color === "silver") ? "transparent" : (color || "white"),
          backgroundImage: color === "gold" 
            ? "linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)" 
            : color === "silver"
            ? "linear-gradient(to right, #8A8A8A, #F5F5F5, #B0B0B0, #FFFFFF, #7A7A7A)"
            : "none",
          WebkitBackgroundClip: (color === "gold" || color === "silver") ? "text" : "none",
          backgroundClip: (color === "gold" || color === "silver") ? "text" : "none",
          WebkitTextFillColor: (color === "gold" || color === "silver") ? "transparent" : "inherit",
        }}
      >
        {text}
      </motion.div>
    </div>
  );
};

export default ParallaxHeading;
