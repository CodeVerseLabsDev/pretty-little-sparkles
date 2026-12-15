"use client";

import React, { useEffect, useRef, useState } from "react";

const STATS = [
  { target: 5684, label: "Complete Project" },
  { target: 5593, label: "Total Download" },
  { target: 5487, label: "Positive Review" },
  { target: 2474, label: "Satisfied Clients" },
  { target: 6497, label: "Cleaning Staff" },
];

function StatIcon({ index, className = "w-11 h-11" }: { index: number; className?: string }) {
  if (index === 0) {
    // Complete Project (Folder with check)
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
        <path d="M9 13l2 2 4-4" />
      </svg>
    );
  }
  if (index === 1) {
    // Total Download (File with down arrow)
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M12 12v6" />
        <path d="M9.5 15.5L12 18l2.5-2.5" />
      </svg>
    );
  }
  if (index === 2) {
    // Positive Review (Message bubble with star/check)
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <path d="M9.5 12l2 2 3.5-3.5" />
      </svg>
    );
  }
  if (index === 3) {
    // Satisfied Clients (Users group)
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  // Cleaning Staff (User with sparkle/broom)
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="7" r="4" />
      <path d="M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
      <path d="M19 4v6M16 7h6" />
    </svg>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 1600;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.target * eased)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasStarted]);

  return (
    <section ref={sectionRef} className="bg-rose-blush py-24 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="group bg-cream-white/15 border border-cream-white/25 rounded-tl-md rounded-tr-md rounded-bl-md rounded-br-[40px] py-12 px-6 min-h-[220px] text-center text-cream-white flex flex-col items-center justify-center transition-all duration-500 ease-out hover:bg-gold-accent hover:border-gold-accent hover:-translate-y-1.5"
          >
            <StatIcon index={idx} className="w-11 h-11 text-cream-white group-hover:text-soft-pink transition-colors duration-500 mb-4" />
            <p className="text-base font-medium text-cream-white/95 mb-2">{stat.label}</p>
            <p className="text-4xl md:text-5xl font-bold tracking-tight">{counts[idx]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
