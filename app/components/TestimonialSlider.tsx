"use client";

import React, { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Pretty Little Sparkles transformed our home! Every corner was spotless, the team was warm and punctual, and the whole house smelled wonderfully fresh.",
    initials: "SV",
    name: "Smith Vectoria",
    role: "Director",
  },
  {
    quote:
      "Their attention to detail is unmatched. From our kitchen surfaces to the bathroom tiles, everything sparkles after every single visit.",
    initials: "AM",
    name: "Amelia Morgan",
    role: "Homeowner",
  },
  {
    quote:
      "Reliable, eco-friendly, and always on time. Booking our weekly office clean has never been easier or more stress-free.",
    initials: "JR",
    name: "James Reynolds",
    role: "Studio Manager",
  },
];

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const item = TESTIMONIALS[active];

  return (
    <div className="md:col-span-6 flex items-center justify-between gap-6">
      <div className="space-y-6 flex-1">
        <span className="text-6xl font-serif text-gold-accent leading-none block">&ldquo;</span>

        <div key={active} className="animate-hero-text space-y-6">
          <p className="text-xl sm:text-2xl md:text-[26px] font-medium leading-relaxed text-cream-white min-h-[140px]">
            {item.quote}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <div className="relative">
              <div className="w-16 h-16 rounded-lg bg-cream-white text-gold-accent font-bold flex items-center justify-center text-lg">
                {item.initials}
              </div>
              <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold-accent text-cream-white text-sm font-bold flex items-center justify-center">
                &ldquo;
              </span>
            </div>
            <div>
              <p className="text-sm text-gold-accent tracking-widest">★★★★★</p>
              <p className="font-bold text-lg">{item.name}</p>
              <p className="text-xs uppercase tracking-wider text-cream-white/80">{item.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Indicator Dots */}
      <div className="flex flex-col items-center gap-2.5 shrink-0">
        {TESTIMONIALS.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show testimonial from ${t.name}`}
            className={`w-2.5 rounded-full transition-all cursor-pointer ${
              idx === active ? "h-6 bg-gold-accent" : "h-2.5 bg-cream-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
