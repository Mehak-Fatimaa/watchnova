"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

interface WatchScrollSequenceProps {
  frameCount: number;
  containerHeight?: string;
}

const WatchScrollSequence: React.FC<WatchScrollSequenceProps> = ({
  frameCount = 240,
  containerHeight = "400vh",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // 1. Scroll Progress Mapping
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0-1) to image index (1-frameCount)
  const imageIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  // 2. Preloading Logic
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        // Matching the filename pattern in /public/ezgif/
        const paddedIndex = i.toString().padStart(3, "0");
        img.src = `/ezgif/ezgif-frame-${paddedIndex}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          setLoadingProgress(Math.floor((loadedCount / frameCount) * 100));
          if (loadedCount === frameCount) {
            setImagesLoaded(true);
            renderCanvas(1); // Render first frame immediately
          }
        };
        images.push(img);
      }
      imagesRef.current = images;
    };

    preloadImages();
  }, [frameCount]);

  // 3. Canvas Rendering Logic
  const renderCanvas = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    const img = imagesRef.current[Math.round(index) - 1];

    if (canvas && ctx && img) {
      // Hardware accelerated clear and draw
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Maintain aspect ratio while filling canvas
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  // 4. Scroll-Linked Animation Loop
  useMotionValueEvent(imageIndex, "change", (latest) => {
    if (imagesLoaded) {
      requestAnimationFrame(() => renderCanvas(latest));
    }
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Re-render current frame on resize
        renderCanvas(imageIndex.get());
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, imageIndex]);

  return (
    <div 
      ref={containerRef} 
      style={{ height: containerHeight, backgroundColor: "#050505" }}
      className="relative w-full"
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* Loading Overlay */}
        {!imagesLoaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white font-sans">
            <div className="text-2xl font-light mb-4 tracking-widest uppercase">Chronos Elite</div>
            <div className="w-48 h-[2px] bg-white/10 overflow-hidden rounded-full">
              <motion.div 
                className="h-full bg-white" 
                initial={{ width: 0 }}
                animate={{ width: `${loadingProgress}%` }}
              />
            </div>
            <div className="mt-2 text-xs opacity-50">{loadingProgress}%</div>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="block w-full h-full object-cover"
          style={{ backgroundColor: "#050505" }}
        />
        
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-40" />
      </div>
    </div>
  );
};

export default WatchScrollSequence;
