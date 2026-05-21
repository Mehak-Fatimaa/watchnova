"use client";

import React from "react";

const band1Items = [
  "MASTER OF TIME",
  "PRECISION CRAFTED",
  "BORN TO ENDURE",
  "BEYOND ORDINARY",
  "LEGACY IN MOTION",
  "WORN BY THE BOLD",
  "FORGED IN GOLD",
  "TIMELESS PRECISION",
];

const band2Items = [
  "WATCHNOVA COLLECTION",
  "HAUTE HORLOGERIE",
  "CALIBRE PERFECTION",
  "SWISS AUTHORITY",
  "WORN BY LEGEND",
  "PERPETUAL EXCELLENCE",
  "MOVEMENT IS POWER",
  "SECONDS DEFINE GREATNESS",
];

const band1Text = band1Items.map((t) => `${t} ✦`).join("  ");
const band2Text = band2Items.map((t) => `${t} ★`).join("  ");

export default function CrossedMarquee() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "380px",
        background: "#000000",
        overflow: "hidden",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-band {
          position: absolute;
          width: 160%;
          left: -30%;
          height: 80px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .marquee-track {
          display: flex;
          align-items: center;
          white-space: nowrap;
          will-change: transform;
          font-family: "DM Sans", sans-serif;
          font-weight: 900;
          font-size: 34px;
          letter-spacing: 0.04em;
          gap: 0;
        }
        .band-1 {
          top: calc(50% - 100px);
          transform: rotate(-13deg);
          background: #c8a96e;
        }
        .band-2 {
          top: calc(50% + 20px);
          transform: rotate(11deg);
          background: #c0bdb5;
        }
        .band-1 .marquee-track {
          color: #0d0d0d;
          animation: scrollLeft 28s linear infinite;
        }
        .band-2 .marquee-track {
          color: #0d0d0d;
          animation: scrollRight 32s linear infinite;
        }
        .marquee-item {
          padding: 0 48px;
          flex-shrink: 0;
        }
      `}} />

      {/* Band 1 — Golden, tilted -13deg, scrolls left */}
      <div className="marquee-band band-1">
        <div className="marquee-track">
          {/* duplicated 4x for seamless loop */}
          {[...Array(4)].map((_, i) => (
            <span key={i} className="marquee-item">{band1Text}</span>
          ))}
        </div>
      </div>

      {/* Band 2 — Warm grey, tilted +11deg, scrolls right */}
      <div className="marquee-band band-2">
        <div className="marquee-track">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="marquee-item">{band2Text}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
