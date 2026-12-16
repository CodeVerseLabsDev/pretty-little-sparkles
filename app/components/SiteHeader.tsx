"use client";

import React, { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

function NavInner({ sticky = false }: { sticky?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full max-w-[1530px] mx-auto px-[15px]">
      <div className={`flex items-center justify-between ${sticky ? "h-[90px] lg:h-[123px]" : "h-[90px] lg:h-[110px]"}`}>
        {/* Left: Logo + Search + Socials (Gatre main-header-one__left) */}
        <div className="flex items-center gap-6 xl:gap-8">
          <a href="#home" className="flex items-center shrink-0">
            <img
              src="/images/logo.png"
              alt="Pretty Little Sparkles"
              className="h-[50px] w-auto object-contain"
            />
          </a>

          {/* Search icon */}
          <a
            href="#services"
            aria-label="Search"
            className="hidden xl:flex items-center justify-center text-cream-white hover:text-gold-accent transition-colors"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </a>

          {/* Social links */}
          <ul className="hidden 2xl:flex items-center gap-4 border-l border-cream-white/30 pl-6">
            {[
              { label: "Twitter", text: "t" },
              { label: "Facebook", text: "f" },
              { label: "Pinterest", text: "p" },
              { label: "Instagram", text: "ig" },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href="#contact"
                  aria-label={s.label}
                  className="text-[14px] font-semibold text-cream-white hover:text-gold-accent transition-colors"
                >
                  {s.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Middle: Nav Links (16px / 600, 42px gap) */}
        <ul className={`hidden lg:flex items-center ${sticky ? "gap-[30px]" : "gap-[42px]"}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[16px] leading-[26px] font-semibold text-cream-white hover:text-gold-accent transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Contact Box (1px divider + 40px left padding + 40px circle phone icon) */}
        <div className={`flex items-center gap-4 ${sticky ? "lg:hidden" : ""}`}>
          <div className="hidden sm:flex items-center h-10 pl-10 border-l border-cream-white/30">
            <a
              href="tel:426667770000"
              className="flex items-center gap-[15px] text-[18px] leading-[28px] font-semibold text-cream-white hover:text-gold-accent transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-gold-accent flex items-center justify-center text-cream-white shrink-0">
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              42 666 777 0000
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-cream-white cursor-pointer"
          >
            <span className="w-6 h-[2px] bg-current" />
            <span className="w-6 h-[2px] bg-current" />
            <span className="w-6 h-[2px] bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="lg:hidden pb-5 flex flex-col gap-3 bg-rose-blush/95 rounded-md px-5 py-4 mb-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-[16px] font-semibold text-cream-white hover:text-gold-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Main header: absolute, transparent, 110px */}
      <nav className="absolute top-0 left-0 right-0 z-30 w-full">
        <NavInner />
      </nav>

      {/* Sticky header: fixed, solid, slides in on scroll */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full bg-rose-blush shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-transform duration-500 ${
          stuck ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!stuck}
      >
        <NavInner sticky />
      </nav>
    </>
  );
}
