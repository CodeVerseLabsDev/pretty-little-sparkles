import React from "react";
import SiteHeader from "./components/SiteHeader";
import HeroSlider from "./components/HeroSlider";
import StatsCounter from "./components/StatsCounter";
import PortfolioSlider from "./components/PortfolioSlider";
import TestimonialSlider from "./components/TestimonialSlider";

const SERVICES = [
  { title: "Indoor Cleaning", desc: "Thorough indoor care for every living space." },
  { title: "House Cleaning", desc: "Top-to-bottom home cleaning on your schedule." },
  { title: "Plumbing Cleaning", desc: "Hygienic sink, drain and fixture detailing." },
  { title: "Window Cleaning", desc: "Crystal-clear, streak-free glass every time." },
  { title: "Toilet Cleaning", desc: "Deep sanitization for spotless restrooms." },
  { title: "Mirror Cleaning", desc: "Smudge-free, sparkling mirrors in every room." },
  { title: "Floor Cleaning", desc: "Gentle mopping, polishing and floor care." },
  { title: "Kitchen Cleaning", desc: "Sanitized counters and grease-free surfaces." },
];

const STEPS = [
  { num: "01", title: "Start Cleaning", desc: "Choose your service and preferred time slot in just a few seconds.", filled: false },
  { num: "02", title: "Choose Category", desc: "Pick the exact residential or commercial package that you need.", filled: false },
  { num: "03", title: "Account Check In", desc: "Confirm your booking details and track your team as they arrive.", filled: true },
  { num: "04", title: "Clean Property", desc: "Relax while we leave every single corner fresh and sparkling.", filled: false },
];

const PROJECTS = [
  { title: "House Cleaning", category: "Residential", image: "/images/portfolio-1.jpg" },
  { title: "Indoor Cleaning", category: "Deep Care", image: "/images/about-main.jpg" },
  { title: "Mirror Cleaning", category: "Glass & Shine", image: "/images/about-secondary.jpg" },
  { title: "Floor Cleaning", category: "Polishing", image: "/images/hero-2.jpg" },
];

const TEAM = [
  { name: "Sophia Bennett", role: "Lead Supervisor", image: "/images/team-1.jpg" },
  { name: "Claire Montgomery", role: "Residential Specialist", image: "/images/team-2.jpg" },
  { name: "Martyn Joseph", role: "Senior Cleaner", image: "/images/team-3.jpg" },
  { name: "Elena Vance", role: "Quality Inspector", image: "/images/team-4.jpg" },
];

const PACKAGES = [
  {
    name: "Domestic & Deep Cleaning",
    price: "£17",
    unit: "/hour",
    image: "/images/about-secondary.jpg",
    features: ["Regular Domestic — £17/hr", "One-Off Domestic — £19/hr", "Deep Cleaning — £22/hr", "Minimum Booking: 2 Hours"],
  },
  {
    name: "Specialist & Tenancy",
    price: "£25",
    unit: "/from",
    image: "/images/portfolio-3.jpg",
    features: ["Kitchen Deep Clean — £40", "Bathroom Deep Clean — £25", "End of Tenancy — £100", "Fridge £15 • Oven £45"],
  },
  {
    name: "Christmas Sparkle",
    price: "£35",
    unit: "/from",
    image: "/images/hero-2.jpg",
    features: ["Freshen Up (2 hrs) — £35", "Christmas Clean (3 hrs) — £50", "Deep Clean (4 hrs) — £70", "Full House — £85"],
  },
];

const BLOGS = [
  {
    day: "20",
    month: "May",
    title: "Professional Killer Virus Machine Brand",
    excerpt: "Simple daily habits and tools that keep your spaces tidy.",
    image: "/images/blog-1.jpg",
  },
  {
    day: "20",
    month: "May",
    title: "Things To Know Choosing A Cleaning Services",
    excerpt: "Gentle, non-toxic formulas that protect family and pets.",
    image: "/images/blog-2.jpg",
  },
  {
    day: "20",
    month: "May",
    title: "The Secret Of Cleaning Your House",
    excerpt: "A room-by-room guide to refreshing your home quickly.",
    image: "/images/blog-3.jpg",
  },
];

const CLIENTS = [
  { top: "Cleaning", bottom: "Service", icon: "broom" },
  { top: "Home", bottom: "Cleaner", icon: "house" },
  { top: "House", bottom: "Cleaning", icon: "bucket" },
  { top: "Cleaning", bottom: "Service", icon: "spray" },
  { top: "Super Clean", bottom: "Service", icon: "swoosh" },
  { top: "Sparkle", bottom: "Cleaning", icon: "spray" },
];

function SparkleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

function ServiceIcon({ index, className = "w-[46px] h-[46px]" }: { index: number; className?: string }) {
  const props = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  switch (index) {
    case 0: // Indoor Cleaning (oosouji - broom & duster)
      return (
        <svg {...props}>
          <path d="M19 3L9 13" />
          <path d="M8 12l4 4-6 5-3-3 5-6z" />
          <path d="M5 17l2 2" />
        </svg>
      );
    case 1: // House Cleaning (house)
      return (
        <svg {...props}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M10 20v-5h4v5" />
        </svg>
      );
    case 2: // Plumbing Cleaning (mop)
      return (
        <svg {...props}>
          <path d="M12 2v12" />
          <path d="M8 14h8l2 7H6l2-7z" />
          <path d="M9 17v4M12 17v4M15 17v4" />
        </svg>
      );
    case 3: // Window Cleaning (window)
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="1" />
          <path d="M12 4v16M4 12h16" />
          <path d="M7 7l2 2M15 15l2 2" />
        </svg>
      );
    case 4: // Toilet Cleaning (sanitary)
      return (
        <svg {...props}>
          <path d="M7 4h4v7H7z" />
          <path d="M6 11h12c0 4-2.5 6-6 6s-6-2-6-6z" />
          <path d="M9 17l-1 4h8l-1-4" />
        </svg>
      );
    case 5: // Mirror Cleaning (clean mirror)
      return (
        <svg {...props}>
          <ellipse cx="12" cy="11" rx="6" ry="8" />
          <path d="M9 8l2-2M10 11l3-3" />
          <path d="M12 19v3M9 22h6" />
        </svg>
      );
    case 6: // Floor Cleaning (floor mop)
      return (
        <svg {...props}>
          <path d="M15 3l-5 11" />
          <path d="M5 14h10l1 3H4l1-3z" />
          <path d="M3 20h18" />
        </svg>
      );
    default: // Kitchen Cleaning (washing plate)
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <path d="M5 5l1.5 1.5M18 6l1-1" />
        </svg>
      );
  }
}

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ClientIcon({ type }: { type: string }) {
  const common = { className: "w-14 h-14 text-cream-white shrink-0", viewBox: "0 0 48 48", fill: "none", "aria-hidden": true as const };
  if (type === "house")
    return (
      <svg {...common}>
        <path d="M12 23l12-10 12 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 21v12h16V21" stroke="currentColor" strokeWidth="2" />
        <path d="M10 34c7 4 21 4 28-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  if (type === "bucket")
    return (
      <svg {...common}>
        <path d="M14 20h20l-2 16H16l-2-16z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M17 20c0-3 3-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="2" />
        <circle cx="19" cy="14" r="1.5" fill="currentColor" />
        <circle cx="29" cy="13" r="1.5" fill="currentColor" />
      </svg>
    );
  if (type === "spray")
    return (
      <svg {...common}>
        <path d="M20 14h8l1 5h-10l1-5zM18 19h12l2 17H16l2-17z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M24 14v-3h6M14 14l-3-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  if (type === "swoosh")
    return (
      <svg {...common}>
        <path d="M8 30c8 8 24 8 32-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 10l1.5 3.5L23 15l-3.5 1.5L18 20l-1.5-3.5L13 15l3.5-1.5L18 10z" fill="currentColor" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M24 6A18 18 0 1 0 40 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M26 10l-3 14m-4 0h8l2 9H17l2-9z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-cream-white text-gold-accent font-sans selection:bg-soft-pink selection:text-gold-accent overflow-x-hidden">
      {/* 1. HEADER & HERO (header 110px overlays hero 896px) */}
      <header className="relative">
        <SiteHeader />
        <HeroSlider />
      </header>

      {/* 2. ABOUT — padding 120/120, 2 x 570px columns */}
      <section id="about" className="relative py-[80px] lg:py-[120px] bg-cream-white overflow-hidden">
        <img
          src="/images/about-shape.png"
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute left-0 top-0 bottom-0 h-full w-auto opacity-25 pointer-events-none"
        />
        <div className="container-main relative z-10 grid lg:grid-cols-2 gap-[30px] items-start">
          {/* Left collage: 570 x 515, padding-left 100 */}
          <div className="relative pl-0 sm:pl-[100px] mb-[100px] lg:mb-0">
            <div className="h-[420px] sm:h-[515px] rounded-br-[60px] overflow-hidden bg-soft-pink/30">
              <img src="/images/about-main.jpg" alt="Fresh & Joyful Cleaning" className="w-full h-full object-cover" />
            </div>

            {/* Experience box: padding 42/50/37, radius 10 (bl 0), dashed inset 10px */}
            <div className="absolute top-0 left-0 z-10 bg-gold-accent text-cream-white pt-[42px] px-[50px] pb-[37px] rounded-[10px] rounded-bl-none">
              <div className="absolute inset-[10px] border-2 border-dashed border-cream-white rounded-[6px] pointer-events-none" />
              <div className="relative flex items-center gap-[15px]">
                <span className="text-[60px] leading-[0.8em] font-semibold">20</span>
                <span className="text-[20px] leading-[24px] font-medium">
                  Years Of
                  <br />
                  Experience
                </span>
              </div>
            </div>

            {/* Secondary image: 300 x 265, left 0, bottom -100 */}
            <div className="hidden sm:block absolute left-0 bottom-[-100px] w-[300px] h-[265px] rounded-br-[60px] overflow-hidden border-[10px] border-cream-white bg-rose-blush z-10">
              <img src="/images/about-secondary.jpg" alt="Detail & Glass Care" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Right content */}
          <div>
            <div className="sec-title pb-[37px]">
              <span className="sec-tagline">About Us</span>
              <h2 className="sec-heading lg:text-[43px]">Excellent Techniques For Effective Cleaning</h2>
            </div>
            <p className="body-text text-rose-blush">
              Our trained specialists combine proven methods with gentle, effective products so every room feels
              fresh, bright, and welcoming every single day.
            </p>

            {/* Checklist 1: mt 22, pl 27 */}
            <ul className="mt-[22px] space-y-1">
              {[
                "Spotless results with eco-friendly, family-safe formulas",
                "Dedicated professionals committed to every corner",
              ].map((line) => (
                <li key={line} className="relative pl-[27px] body-text text-rose-blush">
                  <CheckIcon className="absolute left-0 top-[9px] w-[14px] h-[14px] text-gold-accent" />
                  {line}
                </li>
              ))}
            </ul>

            {/* Checklist 2: 2 cols, mt 35, 30px icons, 18px/500 */}
            <ul className="mt-[35px] grid sm:grid-cols-2 gap-y-[15px] gap-x-[30px]">
              {["All In All Services", "Book Manage & Pay", "100% Satisfaction", "Flexible Scheduling"].map((item) => (
                <li key={item} className="flex items-center gap-[15px] text-[18px] leading-[28px] font-medium text-gold-accent">
                  <span className="w-[30px] h-[30px] rounded-full bg-rose-blush flex items-center justify-center text-cream-white shrink-0">
                    <CheckIcon className="w-[14px] h-[14px]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Bottom: mt 48, button + CEO in one row */}
            <div className="mt-[48px] flex flex-col sm:flex-row sm:items-center gap-6 lg:gap-8">
              <a href="#services" className="btn-main px-9 bg-rose-blush text-cream-white hover:bg-gold-accent shrink-0">
                Read More +
              </a>
              <div className="flex items-center gap-[15px]">
                <div className="w-[65px] h-[65px] rounded-full bg-soft-pink border-2 border-gold-accent flex items-center justify-center text-gold-accent font-bold text-[18px] shrink-0">
                  CW
                </div>
                <div>
                  <h4 className="text-[22px] leading-[30px] font-semibold text-gold-accent whitespace-nowrap">Charlotte Woodings</h4>
                  <p className="text-[14px] leading-[22px] font-medium text-rose-blush whitespace-nowrap">CEO - Pretty Little Sparkles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CTA — padding 88/88, overlaps next section by 65px */}
      <section className="relative z-10 py-[60px] lg:py-[88px] mb-[-65px] bg-rose-blush overflow-hidden">
        <img
          src="/images/services-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
        />
        <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden lg:block absolute top-8 left-12 w-[36px] h-[36px] opacity-70 pointer-events-none" />
        <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden lg:block absolute bottom-8 right-12 w-[24px] h-[24px] opacity-60 pointer-events-none" />
        <div className="relative w-full max-w-[1400px] mx-auto px-[15px] flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="max-w-[780px] text-[30px] leading-[42px] lg:text-[45px] lg:leading-[60px] font-semibold text-cream-white text-center lg:text-left">
            Have You Any Question We Are 24 Hours Support
          </h2>
          <div className="lg:pr-[80px]">
            <a href="#contact" className="btn-main bg-cream-white text-gold-accent hover:bg-gold-accent hover:text-cream-white">
              Contact Us +
            </a>
          </div>
        </div>
      </section>

      {/* 4. SERVICES — padding 186/90, 4 cols x 270x295, cols 2 & 4 offset 60px */}
      <section id="services" className="relative pt-[140px] lg:pt-[186px] pb-[60px] lg:pb-[90px] bg-[#FDF1F5] overflow-hidden">
        <img
          src="/images/services-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute top-0 right-0 h-full w-full lg:w-[60%] object-cover pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #FDF1F5 0%, #FDF1F5 9%, #FDF1F5 79%, rgba(253,241,245,0.05) 93%)",
          }}
        />
        <div className="container-main relative z-10">
          <div className="sec-title text-center">
            <span className="sec-tagline">What We Do</span>
            <h2 className="sec-heading">Provide Worldwide Services</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px]">
            {[0, 1, 2, 3].map((col) => (
              <div key={col} className={col % 2 === 1 ? "lg:mt-[60px]" : ""}>
                {[SERVICES[col], SERVICES[col + 4]].map((service, row) => {
                  const featured = (col + row) % 2 === 1;
                  return (
                    <div
                      key={service.title}
                      className={`mb-[30px] min-h-[295px] pt-[60px] px-[30px] pb-[52px] corner-br card-shadow transition-transform hover:-translate-y-1 ${
                        featured ? "bg-rose-blush text-cream-white" : "bg-white text-gold-accent"
                      }`}
                    >
                      {/* 65px icon over 55px circle */}
                      <div className="relative w-[65px] h-[65px] mb-[22px]">
                        <span
                          className={`absolute left-0 bottom-0 w-[55px] h-[55px] rounded-full ${
                            featured ? "bg-cream-white/20" : "bg-soft-pink/60"
                          }`}
                        />
                        <ServiceIcon index={col + row * 4} className={`relative z-10 ml-[14px] mt-[6px] w-[46px] h-[46px] ${featured ? "text-cream-white" : "text-gold-accent"}`} />
                      </div>
                      <h3 className="text-[20px] leading-[30px] font-medium mb-[2px]">{service.title}</h3>
                      <p className={`body-text ${featured ? "text-cream-white/90" : "text-rose-blush"}`}>{service.desc}</p>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK — 430px cards either side of 500x555 arch image */}
      <section className="sec-pad bg-white">
        <div className="container-main">
          <div className="sec-title text-center">
            <span className="sec-tagline">How We Work</span>
            <h2 className="sec-heading">Our Services Provide Four Step</h2>
          </div>

          <div className="relative">
            {/* Arch image: 500 x 555, top radius 250 */}
            <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[555px] rounded-t-[250px] overflow-hidden bg-soft-pink/50">
              <img src="/images/how-we-work.jpg" alt="How We Work" className="w-full h-full object-cover" />
            </div>

            <div className="relative z-10 grid md:grid-cols-2 lg:flex lg:justify-between gap-x-[30px]">
              {[STEPS.slice(0, 2), STEPS.slice(2, 4)].map((group, gi) => (
                <ul key={gi} className="lg:w-[430px]">
                  {group.map((step) => (
                    <li key={step.num} className="relative pt-[50px] mb-[31px]">
                      {/* Number badge: 90 x 90, left 40 */}
                      <span
                        className={`absolute top-0 left-[40px] z-10 w-[90px] h-[90px] rounded-[6px] flex items-center justify-center text-[35px] leading-[45px] font-semibold ${
                          step.filled ? "bg-cream-white text-gold-accent card-shadow" : "bg-rose-blush text-cream-white"
                        }`}
                      >
                        {step.num}
                      </span>
                      <div
                        className={`pt-[67px] px-[40px] pb-[36px] corner-br card-shadow ${
                          step.filled ? "bg-rose-blush text-cream-white" : "bg-white text-gold-accent"
                        }`}
                      >
                        <h3 className="text-[26px] leading-[36px] font-bold mb-[17px]">{step.title}</h3>
                        <p className={`text-[14px] leading-[28px] ${step.filled ? "text-cream-white/90" : "text-rose-blush"}`}>
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. COUNTER */}
      <StatsCounter />

      {/* 7. PORTFOLIO — 1880 container, 4 cols, card 326 x 315 */}
      <section id="projects" className="sec-pad bg-cream-white">
        <div className="w-full max-w-[1880px] mx-auto px-[15px]">
          <div className="sec-title text-center">
            <span className="sec-tagline">Our Portfolio</span>
            <h2 className="sec-heading">Introduce Our Project</h2>
          </div>

          <PortfolioSlider />
        </div>
      </section>

      {/* 8. TEAM — padding 120 / 290 (brand section overlaps) */}
      <section className="pt-[80px] lg:pt-[120px] pb-[250px] lg:pb-[290px] bg-[#FDF1F5]">
        <div className="container-main">
          <div className="sec-title text-center">
            <span className="sec-tagline">Team Member</span>
            <h2 className="sec-heading">We Have Expert Team Member</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px]">
            {TEAM.map((member) => (
              <div key={member.name} className="group relative mb-[30px] h-[328px] corner-br overflow-hidden bg-cream-white">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-gold-accent text-cream-white rounded-full py-2.5 px-2 flex flex-col items-center gap-2.5 opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  {["f", "t", "in", "ig"].map((icon) => (
                    <a
                      key={icon}
                      href="#contact"
                      aria-label={icon}
                      className="w-6 h-6 rounded-full bg-cream-white text-gold-accent text-[10px] font-bold flex items-center justify-center hover:bg-soft-pink transition-colors"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
                {/* Hover box: padding 22/20/23 */}
                <div className="absolute bottom-0 left-0 bg-gold-accent text-cream-white pt-[22px] px-[20px] pb-[23px] min-w-[78%] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <h3 className="text-[22px] leading-[32px] font-medium">{member.name}</h3>
                  <p className="text-[15px] leading-[25px]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLIENT — margin-top -200, left photo, right 870px box padding 72/70/70 */}
      <section className="relative mt-[-200px] pb-[80px] lg:pb-[120px]">
        <div
          className="hidden lg:block absolute top-0 left-0 bottom-0 bg-cover bg-center"
          style={{ width: "calc((100% + 130px) / 2)", backgroundImage: "url(/images/client-bg.jpg)" }}
        />
        <div className="container-main relative z-10">
          <div className="ml-auto max-w-[870px] bg-rose-blush text-cream-white pt-[50px] px-[25px] pb-[50px] sm:pt-[72px] sm:px-[70px] sm:pb-[70px]">
            <div className="sec-title pb-[37px]">
              <span className="sec-tagline text-cream-white border-cream-white">Our Client</span>
              <h2 className="sec-heading text-cream-white">
                Our Company
                <br />
                Worldwide Client
              </h2>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 border-t-2 border-l-2 border-cream-white/60">
              {CLIENTS.map((c, i) => (
                <li key={i} className="border-r-2 border-b-2 border-cream-white/60">
                  <a href="#contact" className="py-[20px] flex items-center justify-center hover:bg-cream-white/10 transition-colors">
                    <div className="h-[102px] flex items-center gap-3">
                      <ClientIcon type={c.icon} />
                      <div className="leading-tight">
                        <p className="text-[16px] font-bold">{c.top}</p>
                        <p className="text-[13px] uppercase tracking-wider text-cream-white/85">{c.bottom}</p>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. PRICING — 3 cols x 370, 170px overlapping image, inner padding 134/65/50 */}
      <section className="sec-pad bg-cream-white">
        <div className="container-main">
          <div className="sec-title text-center">
            <span className="sec-tagline">Pricing Plans</span>
            <h2 className="sec-heading">Our Cleaning Packages</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-x-[30px]">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="group relative pt-[65px] mb-[30px]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-[170px] h-[170px] rounded-[10px] overflow-hidden">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                </div>
                <div className="bg-white border border-[#e8e7e7] pt-[134px] px-[30px] xl:px-[65px] pb-[50px] text-center transition-shadow group-hover:shadow-[0px_2px_30px_0px_rgba(9,24,84,0.08)]">
                  <h3 className="text-[18px] leading-[28px] font-semibold text-gold-accent mb-[15px]">{pkg.name}</h3>
                  <div className="inline-block bg-rose-blush group-hover:bg-gold-accent transition-colors pt-[12px] px-[50px] pb-[11px] rounded-[5px]">
                    <p className="text-[26px] leading-[36px] font-bold text-cream-white">
                      {pkg.price}
                      <span className="text-[14px] leading-[24px] font-medium">{pkg.unit}</span>
                    </p>
                  </div>
                  <ul className="mt-[25px] text-left">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="mb-[20px] flex items-center gap-[15px] text-[15px] leading-[25px] text-rose-blush">
                        <span className="w-[35px] h-[35px] rounded-full border border-[#e8e7e7] flex items-center justify-center text-gold-accent shrink-0">
                          <CheckIcon className="w-[14px] h-[14px]" />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#estimate"
                    className="inline-block mt-[20px] pt-[18px] px-[40px] pb-[17px] text-[16px] leading-[26px] font-medium rounded-[5px] bg-soft-pink/30 text-gold-accent hover:bg-gold-accent hover:text-cream-white transition-colors"
                  >
                    Book Now +
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. SLOGAN — padding 143 / 381 (testimonial overlaps -235) */}
      <section id="contact" className="relative pt-[100px] pb-[320px] lg:pt-[143px] lg:pb-[381px] overflow-hidden bg-[#FDF1F5]">
        <img
          src="/images/services-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute top-0 right-0 h-full w-full lg:w-[70%] object-cover pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #FDF1F5 0%, #FDF1F5 9%, #FDF1F5 37%, rgba(253,241,245,0) 74%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[1530px] mx-auto px-[15px]">
          <h4 className="text-[22px] leading-[32px] font-semibold text-rose-blush mb-[12px]">Need Any Help</h4>
          <h2 className="text-[34px] leading-[46px] lg:text-[60px] lg:leading-[80px] font-semibold text-gold-accent">
            Don&apos;t Hesitate Contact Us For
            <br className="hidden md:block" /> Better Help &amp; Services
          </h2>
        </div>
      </section>

      {/* 12. TESTIMONIAL + ESTIMATE FORM — margin-top -235, band ends 500px from right */}
      <section id="estimate" className="relative z-10 mt-[-235px]">
        <div className="absolute top-0 bottom-0 left-0 right-0 lg:right-[500px] bg-rose-blush" />
        <div className="container-main relative grid lg:grid-cols-2 gap-x-[30px]">
          {/* Left: 520px, padding 120/120 */}
          <div className="py-[80px] lg:py-[120px] lg:max-w-[520px]">
            <TestimonialSlider />
          </div>

          {/* Right: form 470 wide, absolute bottom 0, padding 43/40/55 */}
          <div className="relative pb-[60px] lg:pb-0">
            <form className="lg:absolute lg:bottom-0 lg:left-0 w-full lg:w-[470px] bg-white card-shadow pt-[43px] px-[25px] sm:px-[40px] pb-[55px]">
              <h3 className="text-[36px] leading-[46px] sm:text-[50px] sm:leading-[60px] font-semibold text-gold-accent">Get A Estimate</h3>
              <div className="mt-[37px]">
                {[
                  { type: "text", ph: "Your Name" },
                  { type: "tel", ph: "Phone Number" },
                ].map((f) => (
                  <input
                    key={f.ph}
                    type={f.type}
                    placeholder={f.ph}
                    className="w-full h-[70px] mb-[20px] px-[20px] rounded-[5px] bg-[#FDF1F5] text-gold-accent placeholder:text-rose-blush text-[15px] focus:outline-none focus:ring-1 focus:ring-gold-accent"
                  />
                ))}
                <select
                  defaultValue=""
                  className="w-full h-[70px] mb-[20px] px-[20px] rounded-[5px] bg-[#FDF1F5] text-rose-blush text-[15px] focus:outline-none focus:ring-1 focus:ring-gold-accent"
                >
                  <option value="" disabled>
                    Choose Services
                  </option>
                  <option value="domestic">Regular Domestic Cleaning</option>
                  <option value="deep">Deep Cleaning</option>
                  <option value="tenancy">End of Tenancy Cleaning</option>
                </select>
                <textarea
                  placeholder="Write Message"
                  className="w-full h-[140px] mb-[20px] pt-[19px] px-[20px] rounded-[5px] bg-[#FDF1F5] text-gold-accent placeholder:text-rose-blush text-[15px] resize-none focus:outline-none focus:ring-1 focus:ring-gold-accent"
                />
                <button
                  type="button"
                  className="w-full h-[65px] bg-rose-blush text-cream-white text-[18px] font-semibold capitalize hover:bg-gold-accent transition-colors cursor-pointer"
                >
                  Make An Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 13. BLOG — 3 cols x 370, image 250, content padding 60/20/29/35 */}
      <section id="blog" className="sec-pad bg-cream-white">
        <div className="container-main">
          <div className="sec-title text-center">
            <span className="sec-tagline">Our Blog</span>
            <h2 className="sec-heading">Our Latest News &amp; Blog</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-x-[30px]">
            {BLOGS.map((post) => (
              <article key={post.title} className="mb-[30px]">
                <div className="relative h-[250px] rounded-t-[10px] bg-soft-pink">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover rounded-t-[10px]" />
                  {/* Date: 70 x 70, left 35, bottom -35 */}
                  <div className="absolute left-[35px] bottom-[-35px] w-[70px] h-[70px] rounded-[6px] bg-rose-blush text-cream-white flex flex-col items-center justify-center text-[15px] leading-[20px] font-medium">
                    <span>{post.day}</span>
                    <span>{post.month}</span>
                  </div>
                </div>
                <div className="bg-white rounded-b-[10px] pt-[60px] pr-[20px] pb-[29px] pl-[35px] shadow-[0px_10px_60px_0px_rgba(0,0,0,0.07)]">
                  <div className="flex items-center gap-[20px] mb-[22px] text-[15px] leading-[20px] font-semibold text-rose-blush">
                    <span>Admin</span>
                    <span>02 Comment</span>
                  </div>
                  <h3 className="text-[24px] leading-[34px] font-semibold text-gold-accent mb-[21px]">{post.title}</h3>
                  <p className="body-text text-rose-blush mb-[34px]">{post.excerpt}</p>
                  <div className="border-t border-[#e4e4ea] pt-[20px] flex items-center justify-between">
                    <a href="#blog" className="text-[14px] leading-[24px] font-semibold text-gold-accent hover:text-rose-blush transition-colors">
                      Read more
                    </a>
                    <a
                      href="#blog"
                      aria-label={`Read ${post.title}`}
                      className="w-[35px] h-[35px] rounded-full bg-rose-blush text-cream-white flex items-center justify-center text-[14px] hover:bg-gold-accent transition-colors"
                    >
                      &rarr;
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FOOTER */}
      <footer className="bg-rose-blush text-cream-white">
        {/* Top contact band: inner padding 68/100/80 */}
        <div className="relative overflow-hidden border-b border-cream-white/15">
          <img
            src="/images/services-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
          />
          <img
            src="/images/footer-plane.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute left-0 bottom-3 w-[440px] opacity-35 pointer-events-none"
          />
          <img
            src="/images/footer-plane.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute right-[12%] -top-10 w-[320px] rotate-[135deg] opacity-35 pointer-events-none"
          />
          <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden lg:block absolute left-12 top-12 w-[38px] h-[38px] opacity-75 pointer-events-none" />
          <img src="/images/sparkle-star.png" alt="" aria-hidden="true" className="hidden lg:block absolute right-20 top-10 w-[24px] h-[24px] opacity-60 pointer-events-none" />
          <div className="container-main relative">
            <div className="pt-[68px] pb-[80px] lg:px-[100px] text-center">
              <h2 className="text-[34px] leading-[44px] md:text-[50px] md:leading-[60px] font-medium tracking-[-0.02em] mb-[40px] md:mb-[58px]">
                We are here to help you.
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
                {["Name:", "Email:", "Phone:"].map((ph) => (
                  <input
                    key={ph}
                    type="text"
                    placeholder={ph}
                    className="h-[60px] px-[20px] rounded-[5px] bg-white text-gold-accent placeholder:text-rose-blush text-[15px] focus:outline-none"
                  />
                ))}
                <button
                  type="button"
                  className="h-[60px] px-[40px] rounded-[5px] bg-white text-rose-blush text-[16px] font-medium hover:bg-gold-accent hover:text-cream-white transition-colors cursor-pointer"
                >
                  Send Message +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Widgets: padding 120 / 114 */}
        <div className="relative overflow-hidden pt-[80px] pb-[70px] lg:pt-[120px] lg:pb-[114px]">
          <img
            src="/images/footer-dots.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute left-0 top-0 bottom-0 -scale-x-100 h-full w-auto opacity-20 pointer-events-none"
          />
          <img
            src="/images/footer-dots.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-0 bottom-0 h-full w-auto opacity-20 pointer-events-none"
          />
          <img
            src="/images/sparkle-star.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute left-2 bottom-10 w-[56px] h-[56px] opacity-30 pointer-events-none"
          />
          <img
            src="/images/sparkle-star.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute right-[31%] bottom-6 w-[44px] h-[44px] rotate-12 opacity-30 pointer-events-none"
          />
          <img
            src="/images/sparkle-star.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute right-16 top-14 w-[52px] h-[52px] rotate-12 opacity-30 pointer-events-none"
          />
          <div className="container-main relative z-10 grid sm:grid-cols-2 lg:grid-cols-[270px_170px_370px_270px] gap-[30px] lg:justify-between">
            <div>
              <h4 className="text-[24px] leading-[34px] font-bold mb-[22px]">About</h4>
              <p className="body-text text-cream-white/80">
                Bringing gentle, reliable and sparkling clean spaces to homes and businesses every day.
              </p>
              <div className="flex items-center gap-[6px] mt-[20px]">
                {["t", "f", "p", "ig"].map((icon) => (
                  <a
                    key={icon}
                    href="#contact"
                    aria-label={icon}
                    className="w-[40px] h-[40px] rounded-full bg-cream-white/10 hover:bg-gold-accent text-cream-white text-[13px] font-bold flex items-center justify-center transition-colors"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[24px] leading-[34px] font-bold mb-[22px]">Links</h4>
              <ul>
                {[
                  ["#about", "About"],
                  ["#services", "Meet Our Team"],
                  ["#services", "What We Do"],
                  ["#projects", "Our Pricing"],
                  ["#contact", "Contact"],
                ].map(([href, label]) => (
                  <li key={label} className="mb-[11px]">
                    <a href={href} className="text-[15px] leading-[25px] font-medium text-cream-white/80 hover:text-gold-accent transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[24px] leading-[34px] font-bold mb-[22px]">Latest Blog</h4>
              <div className="space-y-[20px]">
                {[
                  { date: "28 Jan, 2024", title: "Professional Sparkle Home Cleaning", image: "/images/blog-1.jpg" },
                  { date: "26 Jan, 2024", title: "Eco-Safe Deep Kitchen Care", image: "/images/blog-2.jpg" },
                ].map((item) => (
                  <a key={item.date} href="#blog" className="flex items-center gap-[20px] group">
                    <img src={item.image} alt="" className="w-[80px] h-[80px] rounded-[5px] object-cover shrink-0" />
                    <div>
                      <p className="text-[14px] leading-[24px] text-gold-accent">{item.date}</p>
                      <p className="text-[16px] leading-[30px] font-semibold group-hover:text-gold-accent transition-colors">{item.title}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[24px] leading-[34px] font-bold mb-[22px]">Newsletter</h4>
              <p className="body-text text-cream-white/80 mb-[20px]">Subscribe to get our latest updates &amp; news.</p>
              <div className="relative w-full max-w-[270px]">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full h-[60px] pl-[30px] pr-[70px] rounded-[10px] bg-cream-white/10 text-cream-white placeholder:text-cream-white/75 text-[14px] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Subscribe"
                  className="absolute top-[10px] right-[10px] w-[50px] h-[40px] rounded-[5px] bg-white text-rose-blush hover:bg-gold-accent hover:text-cream-white transition-colors flex items-center justify-center cursor-pointer"
                >
                  &#9993;
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright bar: padding 25 / 24 */}
        <div className="border-t border-cream-white/15 pt-[25px] pb-[24px]">
          <div className="container-main flex flex-col md:flex-row items-center justify-between gap-3 text-[16px] leading-[30px]">
            <p>&copy; 2026 Pretty Little Sparkles. All rights reserved.</p>
            <ul className="flex items-center">
              {["Terms & Condition", "Privacy", "Support"].map((item, i) => (
                <li key={item} className={i > 0 ? "border-l border-cream-white/40 pl-[15px] ml-[15px]" : ""}>
                  <a href="#contact" className="hover:text-gold-accent transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
