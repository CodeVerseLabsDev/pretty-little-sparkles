"use client";

import React, { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "Pretty Little Sparkles transformed our home. Every corner was spotless and fresh!",
    initials: "SV",
    name: "Smith Vectoria",
    role: "Director",
  },
  {
    quote:
      "Their attention to detail is unmatched. Everything sparkles after every visit!",
    initials: "AM",
    name: "Amelia Morgan",
    role: "Homeowner",
  },
  {
    quote:
      "Reliable, eco-friendly and always on time. Booking has never been this easy!",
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
    <div className="text-cream-white">
      {/* Quote icon 45px, mb 17 */}
      <span className="block text-[90px] leading-[45px] h-[45px] font-serif text-cream-white mb-[17px]">&ldquo;</span>

      <div key={active} className="animate-hero-text">
        {/* Quote: 38px / 60px / 500 */}
        <p className="text-[26px] leading-[42px] lg:text-[38px] lg:leading-[60px] font-medium lg:min-h-[300px]">
          {item.quote}
        </p>

        {/* Client info: mt 70 */}
        <div className="mt-[50px] lg:mt-[70px] flex items-center gap-[25px]">
          <div className="relative">
            <div className="w-[100px] h-[100px] rounded-tl-[30px] border-[5px] border-cream-white bg-soft-pink text-gold-accent font-bold flex items-center justify-center text-[24px]">
              {item.initials}
            </div>
            <span className="absolute -bottom-[10px] -right-[30px] w-[60px] h-[60px] rounded-full bg-gold-accent text-cream-white text-[40px] leading-none font-serif flex items-center justify-center pt-3">
              &ldquo;
            </span>
          </div>
          <div className="pl-[25px]">
            <p className="text-[15px] text-gold-accent tracking-widest">★★★★★</p>
            <p className="text-[24px] leading-[34px] font-semibold">{item.name}</p>
            <p className="text-[14px] leading-[24px] font-semibold uppercase tracking-[0.1em]">{item.role}</p>
          </div>
        </div>
      </div>

      {/* Dots (hidden on desktop like reference) */}
      <div className="flex lg:hidden items-center gap-2.5 mt-8">
        {TESTIMONIALS.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show testimonial from ${t.name}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              idx === active ? "w-6 bg-gold-accent" : "w-2.5 bg-cream-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
