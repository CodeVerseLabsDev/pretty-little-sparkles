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

function OdometerNumber({ target, active }: { target: number; active: boolean }) {
  const formatted = target.toLocaleString("en-US");
  return (
    <span className="inline-flex items-center justify-center text-[38px] leading-[48px] font-medium tabular-nums" aria-label={formatted}>
      {formatted.split("").map((char, i) => {
        if (char === ",") {
          return <span key={i}>,</span>;
        }
        const digit = Number(char);
        return (
          <span key={i} className="inline-block h-[48px] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: active ? `translateY(-${digit * 10}%)` : "translateY(0%)",
                transitionDelay: `${i * 90}ms`,
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n} className="h-[48px] leading-[48px] block">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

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

  return (
    <section ref={sectionRef} className="relative sec-pad bg-rose-blush overflow-hidden">
      {/* Subtle pattern (3% opacity) */}
      <img
        src="/images/services-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.06] pointer-events-none"
      />
      <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden md:block absolute top-10 left-12 w-[32px] h-[32px] opacity-60 pointer-events-none" />
      <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden md:block absolute bottom-10 right-14 w-[46px] h-[46px] opacity-50 pointer-events-none" />
      {/* 5 cols, 30px gap, card 204 x 245 */}
      <div className="container-main relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-[30px]">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="group mb-[30px] pt-[45px] px-[15px] pb-[32px] bg-cream-white/20 corner-br text-center text-cream-white transition-colors duration-500 hover:bg-gold-accent"
          >
            <StatIcon index={idx} className="w-[50px] h-[50px] mx-auto mb-[23px] text-cream-white" />
            <p className="text-[18px] leading-[28px] mb-[15px]">{stat.label}</p>
            <OdometerNumber target={stat.target} active={hasStarted} />
          </div>
        ))}
      </div>
    </section>
  );
}
