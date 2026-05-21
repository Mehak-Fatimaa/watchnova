"use client";

import React, { useEffect, useRef, useState } from "react";

interface SlideHeadingProps {
  text: string;
  direction?: "left" | "right";
  delay?: number;
  className?: string;
}

const SlideHeading: React.FC<SlideHeadingProps> = ({
  text,
  direction = "left",
  delay = 0,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const initialX = direction === "left" ? -120 : 120;

  return (
    <div className="overflow-hidden w-full py-4">
      <div
        ref={elementRef}
        className={`font-playfair font-black tracking-[-0.05em] leading-[1.05] text-white uppercase ${className}`}
        style={{
          fontSize: "clamp(3rem, 8vw, 6rem)",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateX(0)" : `translateX(${initialX}px)`,
          transition: "opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
          transitionDelay: `${delay}ms`,
          willChange: "opacity, transform",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default SlideHeading;
