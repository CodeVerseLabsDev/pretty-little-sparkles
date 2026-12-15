"use client";

import React, { useEffect, useState } from "react";

const SLIDES = [
  {
    subtitle: "Welcome Cleaning Company",
    title: "So Fresh & So Clean... We Promise!",
    description:
      "We will help you to feel better and enjoy every single day with a spotless, refreshing space.",
    cta: "Consultation +",
    badge: "100% Sparkle",
    visualTitle: "Window & Glass Care",
    visualSub: "Crystal-clear shine for every room",
    image: "/images/hero-1.jpg",
  },
  {
    subtitle: "Eco-Friendly Experts",
    title: "Sparkling Homes, Golden Touch!",
    description:
      "Our vetted professionals use gentle, non-toxic formulas to keep your family and pets safe.",
    cta: "Book Now +",
    badge: "Eco Safe",
    visualTitle: "Deep Home Sanitization",
    visualSub: "Gentle care with lasting freshness",
    image: "/images/hero-2.jpg",
  },
  {
    subtitle: "24/7 Trusted Service",
    title: "Spotless Offices, Happy Teams!",
    description:
      "Reliable commercial and residential cleaning tailored to your schedule and high standards.",
    cta: "Get Estimate +",
    badge: "Top Rated",
    visualTitle: "Commercial Excellence",
    visualSub: "Fresh workspaces every single day",
    image: "/images/hero-1.jpg",
  },
];

function SparkleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[active];

  return (
    <div id="home" className="relative w-full overflow-hidden">
      {/* Subtle decorative sparkles & bubbles */}
      <SparkleIcon className="hidden md:block absolute top-14 left-[20%] w-7 h-7 text-cream-white/25 pointer-events-none" />
      <div className="hidden md:block absolute top-10 left-[22%] w-10 h-10 rounded-full border border-cream-white/25 pointer-events-none" />
      <SparkleIcon className="hidden md:block absolute bottom-14 left-6 w-8 h-8 text-cream-white/20 pointer-events-none" />

      <div className="w-full px-4 md:px-8 grid md:grid-cols-12 items-stretch min-h-[660px] md:min-h-[780px]">
        {/* Left: Vertical Arrow Controls + Animated Text */}
        <div className="md:col-span-6 pt-28 pb-14 md:pt-32 md:pb-20 flex items-center gap-4 md:gap-7 z-10">
          {/* Vertical Prev/Next Buttons */}
          <div className="flex flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full bg-cream-white/20 hover:bg-gold-accent text-cream-white flex items-center justify-center transition-colors border border-cream-white/30 cursor-pointer"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full bg-cream-white/20 hover:bg-gold-accent text-cream-white flex items-center justify-center transition-colors border border-cream-white/30 cursor-pointer"
            >
              &rarr;
            </button>
          </div>

          {/* Animated Slide Text */}
          <div key={active} className="space-y-5 max-w-2xl">
            <div
              className="animate-hero-text flex items-center gap-3 text-cream-white/95 text-base md:text-lg font-medium"
              style={{ animationDelay: "0ms" }}
            >
              <span>{slide.subtitle}</span>
              <span className="h-[2px] w-10 bg-cream-white/70 inline-block" />
            </div>

            <h1
              className="animate-hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-cream-white"
              style={{ animationDelay: "100ms" }}
            >
              {slide.title}
            </h1>

            <p
              className="animate-hero-text text-cream-white/90 text-base md:text-xl max-w-lg leading-relaxed"
              style={{ animationDelay: "200ms" }}
            >
              {slide.description}
            </p>

            <div className="animate-hero-text pt-3" style={{ animationDelay: "300ms" }}>
              <a
                href="#estimate"
                className="inline-flex items-center gap-2 bg-gold-accent text-cream-white px-8 py-4 rounded-full font-semibold text-base hover:bg-cream-white hover:text-gold-accent transition-colors"
              >
                {slide.cta}
              </a>
            </div>
          </div>
        </div>

        {/* Right: Curved Smooth-Transitioning Slide Visual (extends up beside navbar) */}
        <div className="md:col-span-6 relative min-h-[380px] md:min-h-[780px] -mx-4 md:mx-0 md:-mr-8 overflow-hidden">
          {SLIDES.map((item, idx) => (
            <div
              key={item.visualTitle}
              className={`absolute inset-0 rounded-t-[200px] md:rounded-t-none md:rounded-l-[380px] overflow-hidden bg-soft-pink/40 border-t-4 md:border-t-0 md:border-l-4 border-cream-white/40 transition-all duration-700 ease-out ${
                idx === active
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-24 pointer-events-none"
              }`}
            >
              <img
                src={item.image}
                alt={item.visualTitle}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-rose-blush/20" />
            </div>
          ))}

          {/* Slide Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
            {SLIDES.map((item, idx) => (
              <button
                key={item.visualTitle}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === active ? "w-7 bg-gold-accent" : "w-2.5 bg-cream-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
