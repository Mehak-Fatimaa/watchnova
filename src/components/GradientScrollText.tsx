"use client";

import React, { useEffect, useRef, useState } from "react";

interface GradientScrollTextProps {
  text: string;
  gradient?: [string, string];
  className?: string;
}

const GradientScrollText: React.FC<GradientScrollTextProps> = ({
  text,
  gradient = ["#7F77DD", "#1D9E75"],
  className = "",
}) => {
  const words = text.split(" ");
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleIndices((prev) => new Set(prev).add(index));
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: "0px 0px -10% 0px", // Trigger slightly before it hits the center
      }
    );

    const wordElements = containerRef.current?.querySelectorAll(".scroll-word");
    wordElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={containerRef}
      className={`max-w-4xl mx-auto leading-[1.4] tracking-[-0.02em] font-playfair ${className}`}
      style={{
        fontSize: "clamp(2rem, 5vw, 4rem)",
        marginBottom: "20vh",
      }}
    >
      {words.map((word, i) => {
        const isVisible = visibleIndices.has(i);
        return (
          <span
            key={i}
            data-index={i}
            className="scroll-word inline-block mr-[0.25em]"
            style={{
              opacity: isVisible ? 1 : 0.15,
              color: isVisible ? "transparent" : "#555",
              backgroundImage: isVisible
                ? `linear-gradient(to right, ${gradient[0]}, ${gradient[1]})`
                : "none",
              WebkitBackgroundClip: isVisible ? "text" : "none",
              backgroundClip: isVisible ? "text" : "none",
              WebkitTextFillColor: isVisible ? "transparent" : "inherit",
              transition: "all 0.8s cubic-bezier(0.33, 1, 0.68, 1)",
              transitionDelay: isVisible ? `${i * 0.05}s` : "0s",
            }}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
};

export default GradientScrollText;

