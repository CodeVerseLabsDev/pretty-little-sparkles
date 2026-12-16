"use client";

import React, { useEffect, useState } from "react";

const PORTFOLIO_PAGES = [
  [
    { title: "Indoor Cleaning", category: "Residential", image: "/images/portfolio-1.jpg" },
    { title: "House Cleaning", category: "Full Home", image: "/images/about-main.jpg" },
    { title: "Plumbing Cleaning", category: "Fixtures", image: "/images/about-secondary.jpg" },
    { title: "Window Cleaning", category: "Glass & Shine", image: "/images/hero-1.jpg" },
  ],
  [
    { title: "Toilet Cleaning", category: "Sanitization", image: "/images/hero-2.jpg" },
    { title: "Mirror Cleaning", category: "Sparkle Care", image: "/images/how-we-work.jpg" },
    { title: "Floor Cleaning", category: "Polishing", image: "/images/client-bg.jpg" },
    { title: "Kitchen Cleaning", category: "Deep Clean", image: "/images/blog-2.jpg" },
  ],
];

export default function PortfolioSlider() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPage((prev) => (prev + 1) % PORTFOLIO_PAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {PORTFOLIO_PAGES.map((group, gi) => (
            <div key={gi} className="w-full shrink-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px]">
              {group.map((project) => (
                <div
                  key={project.title}
                  className="group relative mb-[30px] aspect-[326/315] rounded-[20px] rounded-tr-[100px] rounded-bl-none overflow-hidden bg-soft-pink/30"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-0 bottom-0 w-[210px] bg-rose-blush text-cream-white pt-[28px] px-[15px] pb-[25px] rounded-tr-[40px]">
                    <p className="text-[16px] leading-[26px] font-semibold">{project.category}</p>
                    <h3 className="text-[21px] leading-[32px] font-semibold">{project.title}</h3>
                  </div>
                  <a
                    href="#contact"
                    aria-label={`View ${project.title}`}
                    className="absolute left-[210px] bottom-0 w-[50px] h-[50px] bg-gold-accent text-cream-white rounded-r-[30px] flex items-center justify-center text-[18px] hover:bg-cream-white hover:text-gold-accent transition-colors"
                  >
                    &rarr;
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Subtle page dots */}
      <div className="flex items-center justify-center gap-2.5 mt-2">
        {PORTFOLIO_PAGES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setPage(idx)}
            aria-label={`Show portfolio set ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              page === idx ? "w-7 bg-gold-accent" : "w-2.5 bg-rose-blush/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
