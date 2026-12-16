"use client";

import React, { useEffect, useState } from "react";

const SLIDES = [
  {
    subtitle: "Welcome Cleaning Company",
    title: "So Fresh & So Clean... We Promise!",
    description:
      "We will help you to feel better and enjoy every single day with a spotless, refreshing space.",
    cta: "Consultation +",
    image: "/images/hero-1.jpg",
  },
  {
    subtitle: "Eco-Friendly Experts",
    title: "Sparkling Homes, Golden Touch!",
    description:
      "Our vetted professionals use gentle, non-toxic formulas to keep your family and pets safe.",
    cta: "Book Now +",
    image: "/images/hero-2.jpg",
  },
  {
    subtitle: "24/7 Trusted Service",
    title: "Spotless Offices, Happy Teams!",
    description:
      "Reliable commercial and residential cleaning tailored to your schedule and high standards.",
    cta: "Get Estimate +",
    image: "/images/hero-1.jpg",
  },
];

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
    <section id="home" className="relative w-full overflow-hidden bg-rose-blush lg:h-[810px]">
      {/* Background pattern layer (88% color + texture) */}
      <img
        src="/images/services-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.12] mix-blend-multiply pointer-events-none"
      />

      {/* Decorative sparkle stars */}
      <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden md:block absolute top-[150px] left-[22%] w-[34px] h-[34px] opacity-80 pointer-events-none" />
      <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden md:block absolute top-[210px] left-[46%] w-[52px] h-[52px] opacity-60 pointer-events-none" />
      <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden md:block absolute bottom-[110px] left-[10%] w-[26px] h-[26px] opacity-70 pointer-events-none" />

      {/* Right image: 900 x 900 circle, top-right corner square, top -35 / right -75 */}
      <div className="hidden lg:block absolute top-[-35px] right-[-75px] w-[900px] h-[900px] rounded-full rounded-tr-none overflow-hidden opacity-50 min-[1600px]:opacity-100">
        {SLIDES.map((item, idx) => (
          <img
            key={idx}
            src={item.image}
            alt=""
            aria-hidden={idx !== active}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              idx === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Arrows: 60 x 60, stacked, left 80px, top 43% */}
      <div className="hidden lg:flex absolute left-[80px] top-[43%] z-20 flex-col gap-[10px]">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="w-[60px] h-[60px] rounded-full bg-cream-white/30 text-cream-white text-[20px] flex items-center justify-center hover:bg-cream-white hover:text-rose-blush transition-colors cursor-pointer"
        >
          &larr;
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="w-[60px] h-[60px] rounded-full bg-cream-white/30 text-cream-white text-[20px] flex items-center justify-center hover:bg-cream-white hover:text-rose-blush transition-colors cursor-pointer"
        >
          &rarr;
        </button>
      </div>

      {/* Content: padding 299 / 225, +165px left inside 1200 container */}
      <div className="container-main relative z-10">
        <div key={active} className="pt-[170px] pb-[90px] lg:pt-[299px] lg:pb-[140px] lg:pl-[165px]">
          <div
            className="animate-hero-text relative inline-block mb-[15px] text-[18px] lg:text-[24px] leading-[29px] font-medium text-cream-white"
            style={{ animationDelay: "0ms" }}
          >
            {slide.subtitle}
            <span className="absolute top-[15px] right-[-60px] w-10 h-[3px] bg-cream-white" />
          </div>

          <h1
            className="animate-hero-text max-w-[640px] text-[40px] lg:text-[60px] leading-[1.2em] font-bold text-cream-white"
            style={{ animationDelay: "100ms" }}
          >
            {slide.title}
          </h1>

          <p
            className="animate-hero-text max-w-[560px] mt-[11px] text-[16px] leading-[32px] text-cream-white"
            style={{ animationDelay: "200ms" }}
          >
            {slide.description}
          </p>

          <div className="animate-hero-text mt-[49px]" style={{ animationDelay: "300ms" }}>
            <a
              href="#estimate"
              className="btn-main bg-gold-accent text-cream-white hover:bg-cream-white hover:text-rose-blush"
            >
              {slide.cta}
            </a>
          </div>

          {/* Mobile arrows */}
          <div className="flex lg:hidden gap-[10px] mt-10">
            <button type="button" onClick={prevSlide} aria-label="Previous slide" className="w-[50px] h-[50px] rounded-full bg-cream-white/30 text-cream-white cursor-pointer">&larr;</button>
            <button type="button" onClick={nextSlide} aria-label="Next slide" className="w-[50px] h-[50px] rounded-full bg-cream-white/30 text-cream-white cursor-pointer">&rarr;</button>
          </div>
        </div>
      </div>
    </section>
  );
}
