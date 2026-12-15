import React from "react";
import HeroSlider from "./components/HeroSlider";
import StatsCounter from "./components/StatsCounter";
import TestimonialSlider from "./components/TestimonialSlider";

const SERVICES = [
  { title: "Indoor Cleaning", desc: "Thorough indoor care for every living space and room.", highlighted: false },
  { title: "House Cleaning", desc: "Top-to-bottom home cleaning tailored to your schedule.", highlighted: true },
  { title: "Plumbing Cleaning", desc: "Hygienic sink, drain, and fixture detailing.", highlighted: false },
  { title: "Window Cleaning", desc: "Crystal-clear streak-free glass for homes and offices.", highlighted: true },
  { title: "Toilet Cleaning", desc: "Deep sanitization for spotless, fresh restrooms.", highlighted: false },
  { title: "Mirror Cleaning", desc: "Smudge-free, sparkling mirrors in every room.", highlighted: true },
  { title: "Floor Cleaning", desc: "Gentle mopping, polishing, and deep floor care.", highlighted: false },
  { title: "Kitchen Cleaning", desc: "Sanitized counters, appliances, and grease-free surfaces.", highlighted: true },
];

const STEPS = [
  { num: "1", title: "Start Cleaning", desc: "Choose your service and preferred time slot in seconds.", filled: false },
  { num: "2", title: "Choose Category", desc: "Pick the exact residential or commercial package you need.", filled: true },
  { num: "3", title: "Account Check In", desc: "Confirm your booking details and track your team arrival.", filled: true },
  { num: "4", title: "Clean Property", desc: "Relax while we leave every corner fresh and sparkling.", filled: false },
];

const STATS = [
  { value: "1,250+", label: "Projects Done" },
  { value: "980+", label: "Happy Clients" },
  { value: "45+", label: "Awards Won" },
  { value: "120+", label: "Team Members" },
  { value: "25+", label: "Years Experience" },
];

const PROJECTS = [
  { title: "House Cleaning", category: "Floor Cleaning", image: "/images/about-secondary.jpg" },
  { title: "Indoor Cleaning", category: "Floor Cleaning", image: "/images/about-main.jpg" },
  { title: "Mirror Cleaning", category: "Floor Cleaning", image: "/images/portfolio-1.jpg" },
  { title: "Floor Cleaning", category: "Floor Cleaning", image: "/images/hero-1.jpg" },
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
    unit: "/ hour",
    features: [
      "Regular Domestic Cleaning — £17/hr",
      "One-Off Domestic Clean — £19/hr",
      "Deep Cleaning — £22/hr",
      "Minimum Booking: 2 Hours",
    ],
  },
  {
    name: "Specialist & Tenancy",
    price: "£25",
    unit: "/ from",
    features: [
      "Kitchen Deep Clean — From £40",
      "Bathroom Deep Clean — From £25",
      "End of Tenancy Cleaning — From £100",
      "Fridge From £15 • Oven From £45",
    ],
  },
  {
    name: "Christmas Sparkle Specials",
    price: "£35",
    unit: "/ from",
    features: [
      "Christmas Freshen Up (2 hrs) — £35",
      "Christmas Clean (3 hrs) — £50",
      "Christmas Deep Clean (4 hrs) — £70",
      "Kitchen & Bath £55 • Full House £85",
    ],
  },
];

const BLOGS = [
  {
    day: "20",
    month: "May",
    title: "Professional Killer Virus Machine Brand",
    excerpt: "Simple daily habits and professional tools that keep your living spaces effortlessly tidy.",
    image: "/images/blog-1.jpg",
  },
  {
    day: "20",
    month: "May",
    title: "Things To Know Choosing A Cleaning Services",
    excerpt: "Protect your family and pets with gentle, non-toxic formulas and vetted specialists.",
    image: "/images/blog-2.jpg",
  },
  {
    day: "20",
    month: "May",
    title: "The Secret Of Cleaning Your House",
    excerpt: "A room-by-room guide to refreshing your home before guests arrive.",
    image: "/images/blog-3.jpg",
  },
];

function SparkleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-cream-white text-gold-accent font-sans selection:bg-soft-pink selection:text-gold-accent">
      {/* 1. HEADER & HERO SECTION */}
      <header className="bg-rose-blush text-cream-white relative overflow-hidden">
        {/* Top Navbar */}
        <nav className="absolute top-0 left-0 right-0 z-20 w-full px-4 md:px-8 py-5 flex items-center justify-between border-b border-cream-white/20">
          <a href="#home" className="flex items-center shrink-0">
            <img
              src="/images/logo.jpg"
              alt="Pretty Little Sparkles"
              className="h-16 md:h-20 w-auto rounded-xl object-contain bg-cream-white px-2.5 py-1.5 shadow-sm"
            />
          </a>
          <ul className="hidden md:flex items-center gap-8 text-base md:text-lg font-medium text-cream-white">
            <li><a href="#home" className="hover:text-soft-pink transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-soft-pink transition-colors">About</a></li>
            <li><a href="#services" className="hover:text-soft-pink transition-colors">Services</a></li>
            <li><a href="#projects" className="hover:text-soft-pink transition-colors">Projects</a></li>
            <li><a href="#blog" className="hover:text-soft-pink transition-colors">Blog</a></li>
            <li><a href="#contact" className="hover:text-soft-pink transition-colors">Contact</a></li>
          </ul>
          <a
            href="#estimate"
            className="bg-gold-accent text-cream-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-soft-pink hover:text-gold-accent transition-colors"
          >
            Get A Quote
          </a>
        </nav>

        {/* Hero Slider */}
        <HeroSlider />
      </header>

      {/* 2. ABOUT / EXPERIENCE SECTION */}
      <section id="about" className="py-28 md:py-32 bg-cream-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Collage */}
          <div className="relative pb-16 pr-2 pt-4">
            {/* Main Image */}
            <div className="ml-auto w-[84%] h-[460px] md:h-[520px] rounded-tl-xl rounded-tr-xl rounded-bl-none rounded-br-[100px] overflow-hidden border-2 border-soft-pink bg-soft-pink/30">
              <img
                src="/images/about-main.jpg"
                alt="Fresh & Joyful Cleaning"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 20 Years Of Experience Badge */}
            <div className="absolute top-0 left-0 bg-gold-accent text-cream-white p-2 rounded-2xl shadow-sm z-10">
              <div className="border-2 border-dashed border-cream-white/75 rounded-xl px-6 py-4 flex items-center gap-4">
                <span className="text-5xl font-bold leading-none">20</span>
                <span className="text-sm font-semibold leading-snug">
                  Years Of
                  <br />
                  Experience
                </span>
              </div>
            </div>

            {/* Secondary Overlapping Image */}
            <div className="absolute bottom-0 left-0 w-[52%] h-[230px] md:h-[250px] rounded-none rounded-br-[72px] overflow-hidden border-8 border-cream-white bg-rose-blush z-10">
              <img
                src="/images/about-secondary.jpg"
                alt="Detail & Glass Care"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <div>
              <span className="text-base md:text-lg font-bold text-rose-blush border-b-2 border-gold-accent pb-1 inline-block">
                About Us
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gold-accent leading-tight">
              Excellent Techniques For Effective Cleaning
            </h2>
            <p className="text-rose-blush text-base md:text-lg leading-relaxed">
              Our trained specialists combine proven methods with gentle, effective products so every room feels fresh, bright, and welcoming every single day.
            </p>

            {/* 2 Outline Check Lines */}
            <div className="space-y-2.5 pt-1">
              {[
                "Spotless results with eco-friendly, family-safe cleaning formulas",
                "Dedicated professionals committed to every corner of your space",
              ].map((line) => (
                <div key={line} className="flex items-center gap-3 text-base text-rose-blush">
                  <span className="w-4 h-4 rounded-full border border-gold-accent flex items-center justify-center text-gold-accent shrink-0">
                    <CheckIcon className="w-2.5 h-2.5" />
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            {/* 2x2 Filled Check Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                "All In All Services",
                "Book Manage & Pay",
                "100% Satisfaction",
                "Flexible Scheduling",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-base font-semibold text-gold-accent">
                  <span className="w-5 h-5 rounded-full bg-rose-blush flex items-center justify-center text-cream-white shrink-0">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <a
                href="#services"
                className="bg-rose-blush text-cream-white px-8 py-4 rounded-full text-base font-semibold hover:bg-gold-accent transition-colors"
              >
                Read More +
              </a>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-soft-pink border-2 border-gold-accent flex items-center justify-center text-gold-accent font-bold text-sm">
                  CW
                </div>
                <div>
                  <p className="text-base font-bold text-gold-accent">Charlotte Woodings</p>
                  <p className="text-sm text-rose-blush">Ceo - Pretty Little Sparkles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 24 HOURS SUPPORT BANNER */}
      <section className="bg-cream-white md:pr-24 lg:pr-40">
        <div className="relative bg-rose-blush py-16 md:py-20 px-4 md:px-10 overflow-hidden">
          <img
            src="/images/services-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
          />
          <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <h3 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-cream-white text-center md:text-left leading-tight max-w-2xl">
              Have You Any Question We Are 24 Hours Support
            </h3>
            <a
              href="#contact"
              className="bg-cream-white text-gold-accent px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-soft-pink transition-colors shrink-0"
            >
              Contact Us +
            </a>
          </div>
        </div>
      </section>

      {/* 4. PROVIDE WORLDWIDE SERVICES */}
      <section id="services" className="relative py-24 bg-soft-pink/25 overflow-hidden">
        <img
          src="/images/services-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-blush border-b-2 border-gold-accent pb-1 inline-block">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gold-accent pt-1">Provide Worldwide Services</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {SERVICES.map((service, idx) => {
              const isRow2Offset = idx === 4 || idx === 6;
              return (
                <div
                  key={service.title}
                  className={`py-12 px-8 min-h-[300px] flex flex-col justify-center rounded-tl-xl rounded-tr-xl rounded-bl-xl rounded-br-[42px] border transition-transform hover:-translate-y-1 ${
                    isRow2Offset ? "lg:mt-14" : ""
                  } ${
                    service.highlighted
                      ? "bg-rose-blush text-cream-white border-rose-blush"
                      : "bg-cream-white text-gold-accent border-soft-pink"
                  }`}
                >
                  <div className="relative w-14 h-14 mb-5 flex items-center justify-center">
                    <div
                      className={`absolute inset-0 rounded-full ${
                        service.highlighted ? "bg-cream-white/20" : "bg-soft-pink/60"
                      }`}
                    />
                    <SparkleIcon
                      className={`relative z-10 w-7 h-7 ${
                        service.highlighted ? "text-cream-white" : "text-gold-accent"
                      }`}
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className={`text-sm leading-relaxed ${service.highlighted ? "text-cream-white/90" : "text-rose-blush"}`}>
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR SERVICES PROVIDE FOUR STEP */}
      <section className="py-32 bg-cream-white">
        <div className="max-w-7xl mx-auto px-3 md:px-5">
          <div className="text-center max-w-4xl mx-auto mb-16 space-y-2">
            <span className="text-sm font-bold uppercase tracking-widest text-rose-blush border-b-2 border-gold-accent pb-1 inline-block">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold-accent pt-1 md:whitespace-nowrap">
              Our Services Provide Four Step
            </h2>
          </div>

          <div className="relative w-full">
            {/* Central Circular Visual */}
            <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
              <div className="w-[420px] h-[420px] lg:w-[500px] lg:h-[500px] rounded-full overflow-hidden border-8 border-cream-white bg-soft-pink/50">
                <img
                  src="/images/how-we-work.jpg"
                  alt="How We Work"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2x2 Overlapping Step Cards */}
            <div className="relative z-10 grid md:grid-cols-2 gap-x-28 gap-y-14">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className={`relative pt-14 pb-12 px-10 min-h-[240px] rounded-tl-lg rounded-tr-lg rounded-bl-lg rounded-br-[48px] border shadow-sm ${
                    step.filled
                      ? "bg-rose-blush text-cream-white border-rose-blush"
                      : "bg-cream-white text-gold-accent border-soft-pink"
                  }`}
                >
                  {/* Overlapping Square Number Badge */}
                  <span
                    className={`absolute -top-6 left-8 w-14 h-14 rounded-md flex items-center justify-center font-bold text-xl shadow-sm ${
                      step.filled
                        ? "bg-cream-white text-gold-accent border border-soft-pink"
                        : "bg-rose-blush text-cream-white"
                    }`}
                  >
                    {step.num}
                  </span>
                  <h3 className="text-3xl font-bold mb-3">{step.title}</h3>
                  <p className={`text-lg leading-relaxed ${step.filled ? "text-cream-white/90" : "text-rose-blush"}`}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. STATS BAR */}
      <StatsCounter />

      {/* 7. INTRODUCE OUR PROJECT */}
      <section id="projects" className="py-32 bg-cream-white">
        <div className="w-full px-2 md:px-4">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <span className="text-sm font-bold uppercase tracking-widest text-rose-blush border-b-2 border-gold-accent pb-1 inline-block">
              Our Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gold-accent pt-1">Introduce Our Project</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="relative rounded-tl-xl rounded-tr-[100px] rounded-bl-xl rounded-br-xl overflow-hidden border border-soft-pink bg-soft-pink/30 h-[420px] md:h-[460px] flex flex-col justify-end group"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Bottom-left overlay box + Gold arrow button */}
                <div className="relative z-10 flex items-end pr-4 pb-0">
                  <div className="bg-rose-blush text-cream-white px-6 py-5 rounded-tr-[36px] flex-1">
                    <p className="text-sm text-cream-white/90 font-medium">{project.category}</p>
                    <h3 className="font-bold text-xl md:text-2xl mt-0.5">{project.title}</h3>
                  </div>
                  <a
                    href="#contact"
                    aria-label={`View ${project.title}`}
                    className="w-12 h-12 bg-gold-accent text-cream-white rounded-tr-xl rounded-br-xl flex items-center justify-center text-lg font-bold hover:bg-soft-pink hover:text-gold-accent transition-colors shrink-0"
                  >
                    &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. EXPERT TEAM MEMBER */}
      <section className="py-28 bg-soft-pink/25">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-sm font-bold uppercase tracking-widest text-rose-blush border-b-2 border-gold-accent pb-1 inline-block">
              Team Member
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gold-accent pt-1">We Have Expert Team Member</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="group relative h-[400px] md:h-[440px] rounded-tl-lg rounded-tr-lg rounded-bl-lg rounded-br-[80px] overflow-hidden border border-rose-blush/40 bg-cream-white"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Hover: Top-Right Vertical Social Pill */}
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

                {/* Hover: Bottom-Left Name & Role Box */}
                <div className="absolute bottom-0 left-0 bg-gold-accent text-cream-white px-6 py-5 min-w-[78%] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <h3 className="font-bold text-xl capitalize leading-tight">{member.name}</h3>
                  <p className="text-sm text-cream-white/90 mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WORLDWIDE CLIENT */}
      <section className="relative bg-cream-white pb-16 overflow-hidden">
        <img
          src="/images/client-bg.jpg"
          alt="Worldwide cleaning supplies"
          className="hidden md:block absolute top-0 left-0 w-[53%] h-full object-cover pointer-events-none"
        />
        <div className="relative z-10 md:ml-[34%] lg:ml-[35%] max-w-4xl px-4 md:px-0">
          {/* Client Grid Card */}
          <div className="bg-rose-blush text-cream-white p-10 md:p-14 lg:p-16 space-y-8 shadow-sm">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-cream-white border-b border-cream-white/50 pb-1 inline-block">
                Our Client
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 leading-snug">
                Our Company Worldwide Client
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-cream-white/30">
              {/* 1. Cleaning Service (Broom + Crescent) */}
              <div className="border-r border-b border-cream-white/30 py-9 px-6 flex items-center justify-center gap-4 hover:bg-cream-white/10 transition-colors">
                <svg className="w-14 h-14 text-cream-white shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M24 6A18 18 0 1 0 40 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M26 10l-3 14m-4 0h8l2 9H17l2-9z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <circle cx="14" cy="14" r="1.5" fill="currentColor" />
                  <circle cx="34" cy="14" r="1.5" fill="currentColor" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-base font-bold">Cleaning</p>
                  <p className="text-sm text-cream-white/85">Service</p>
                </div>
              </div>

              {/* 2. Home Cleaner (House + Swoosh) */}
              <div className="border-r border-b border-cream-white/30 py-9 px-6 flex items-center justify-center gap-4 hover:bg-cream-white/10 transition-colors">
                <svg className="w-14 h-14 text-cream-white shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M12 23l12-10 12 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 21v12h16V21" stroke="currentColor" strokeWidth="2" />
                  <path d="M10 34c7 4 21 4 28-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-base font-bold">Home</p>
                  <p className="text-sm font-semibold">Cleaner</p>
                  <p className="text-xs text-cream-white/75">Your Slogan</p>
                </div>
              </div>

              {/* 3. House Cleaning (Bucket + Foam) */}
              <div className="border-r border-b border-cream-white/30 py-9 px-6 flex items-center justify-center gap-4 hover:bg-cream-white/10 transition-colors">
                <svg className="w-14 h-14 text-cream-white shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M14 20h20l-2 16H16l-2-16z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M17 20c0-3 3-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="2" />
                  <circle cx="19" cy="14" r="1.5" fill="currentColor" />
                  <circle cx="29" cy="13" r="1.5" fill="currentColor" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-base font-bold">House</p>
                  <p className="text-sm font-semibold">Cleaning</p>
                  <p className="text-[11px] uppercase tracking-wider text-cream-white/75">Your Slogan</p>
                </div>
              </div>

              {/* 4. Cleaning Service (Spray Bottle) */}
              <div className="border-r border-b border-cream-white/30 py-9 px-6 flex items-center justify-center gap-4 hover:bg-cream-white/10 transition-colors">
                <svg className="w-14 h-14 text-cream-white shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M20 14h8l1 5h-10l1-5zM18 19h12l2 17H16l2-17z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M24 14v-3h6M14 14l-3-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-base font-bold italic">Cleaning</p>
                  <p className="text-sm italic text-cream-white/90">Service</p>
                  <p className="text-[11px] uppercase tracking-wider text-cream-white/75">Your Slogan</p>
                </div>
              </div>

              {/* 5. Super Clean (Swoosh + Sparkles) */}
              <div className="border-r border-b border-cream-white/30 py-9 px-6 flex flex-col items-center justify-center text-center gap-1.5 hover:bg-cream-white/10 transition-colors">
                <svg className="w-14 h-9 text-cream-white" viewBox="0 0 48 32" fill="none" aria-hidden="true">
                  <path d="M8 20c8 8 24 8 32-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M16 8l1.5 3.5L21 13l-3.5 1.5L16 18l-1.5-3.5L11 13l3.5-1.5L16 8z" fill="currentColor" />
                </svg>
                <p className="text-base font-bold leading-none">Super Clean</p>
                <p className="text-[11px] uppercase tracking-widest text-cream-white/80">Service</p>
              </div>

              {/* 6. Cleaning Service (Spray Bottle) */}
              <div className="border-r border-b border-cream-white/30 py-9 px-6 flex items-center justify-center gap-4 hover:bg-cream-white/10 transition-colors">
                <svg className="w-14 h-14 text-cream-white shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path d="M20 14h8l1 5h-10l1-5zM18 19h12l2 17H16l2-17z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M24 14v-3h6M34 14l3-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div className="text-left leading-tight">
                  <p className="text-base font-bold italic">Cleaning</p>
                  <p className="text-sm italic text-cream-white/90">Service</p>
                  <p className="text-[11px] uppercase tracking-wider text-cream-white/75">Your Slogan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PRICING PACKAGES */}
      <section className="py-20 bg-soft-pink/25">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-blush">Pricing Plans</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gold-accent">Our Cleaning Packages</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-8 border flex flex-col justify-between ${
                  idx === 1
                    ? "bg-rose-blush text-cream-white border-gold-accent"
                    : "bg-cream-white text-gold-accent border-soft-pink"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-xs font-bold mb-4 ${
                      idx === 1 ? "bg-gold-accent text-cream-white" : "bg-soft-pink text-gold-accent"
                    }`}
                  >
                    {pkg.name}
                  </span>
                  <p className="text-4xl font-bold mb-6">
                    {pkg.price}
                    <span className={`text-sm font-normal ${idx === 1 ? "text-cream-white/80" : "text-rose-blush"}`}>
                      {" "}
                      {pkg.unit}
                    </span>
                  </p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm">
                        <CheckIcon className="w-4 h-4 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#estimate"
                  className={`w-full text-center py-3 rounded-full font-semibold text-sm transition-colors ${
                    idx === 1
                      ? "bg-cream-white text-gold-accent hover:bg-soft-pink"
                      : "bg-rose-blush text-cream-white hover:bg-gold-accent"
                  }`}
                >
                  Choose Plan
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONTACT BANNER + TESTIMONIAL & ESTIMATE FORM */}
      <section id="contact" className="bg-cream-white">
        {/* Top Banner (slogan-one) */}
        <div className="relative bg-soft-pink/20 min-h-[340px] py-20 flex items-center overflow-hidden">
          <img
            src="/images/services-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
          />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-rose-blush">
                Need Any Help
              </h4>
              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-gold-accent leading-tight">
                Don&apos;t Hesitate Contact Us For
                <br />
                Better Help &amp; Services
              </h2>
            </div>
          </div>
        </div>

        {/* Overlapping Rose-Blush Testimonial & White Estimate Form */}
        <div id="estimate" className="bg-cream-white md:pr-24 lg:pr-40 pb-20">
          <div className="bg-rose-blush text-cream-white py-14 px-6 md:px-14 lg:px-20 grid md:grid-cols-12 gap-10 items-center">
            {/* Left Auto-Sliding Testimonial */}
            <TestimonialSlider />

            {/* Right Estimate Form Card */}
            <div className="md:col-span-6 flex justify-center md:justify-end">
              <form className="w-full max-w-md bg-cream-white rounded-md p-7 md:p-8 space-y-4 shadow-sm">
                <h3 className="text-2xl font-bold text-gold-accent mb-2">Get A Estimate</h3>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-sm bg-soft-pink/25 border border-soft-pink text-gold-accent placeholder:text-rose-blush text-sm focus:outline-none focus:border-gold-accent"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-sm bg-soft-pink/25 border border-soft-pink text-gold-accent placeholder:text-rose-blush text-sm focus:outline-none focus:border-gold-accent"
                />
                <select
                  defaultValue=""
                  className="w-full px-4 py-3 rounded-sm bg-soft-pink/25 border border-soft-pink text-gold-accent text-sm focus:outline-none focus:border-gold-accent"
                >
                  <option value="" disabled>
                    Choose Services
                  </option>
                  <option value="domestic">Regular Domestic Cleaning</option>
                  <option value="deep">Deep Cleaning</option>
                  <option value="tenancy">End of Tenancy Cleaning</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Write Message"
                  className="w-full px-4 py-3 rounded-sm bg-soft-pink/25 border border-soft-pink text-gold-accent placeholder:text-rose-blush text-sm focus:outline-none focus:border-gold-accent"
                />
                <button
                  type="button"
                  className="w-full bg-rose-blush text-cream-white py-3.5 rounded-sm font-semibold text-sm hover:bg-gold-accent transition-colors cursor-pointer"
                >
                  Make An Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 12. OUR LATEST NEWS & BLOG */}
      <section id="blog" className="py-24 bg-soft-pink/25">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
            <span className="text-sm font-bold uppercase tracking-widest text-rose-blush border-b-2 border-gold-accent pb-1 inline-block">
              Our Blog
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gold-accent pt-1">Our Latest News &amp; Blog</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {BLOGS.map((post) => (
              <article
                key={post.title}
                className="bg-cream-white rounded-xl overflow-hidden border border-rose-blush/30 flex flex-col shadow-sm"
              >
                <div className="h-56 bg-soft-pink relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute -bottom-5 left-6 bg-rose-blush text-cream-white w-14 h-14 rounded-md flex flex-col items-center justify-center leading-tight shadow-sm">
                    <span className="text-base font-bold">{post.day}</span>
                    <span className="text-xs">{post.month}</span>
                  </div>
                </div>

                <div className="pt-9 pb-6 px-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-5 text-xs text-rose-blush font-medium">
                      <span>Admin</span>
                      <span>02 Comment</span>
                    </div>
                    <h3 className="font-bold text-xl text-rose-blush leading-snug">{post.title}</h3>
                    <p className="text-sm text-rose-blush/85 leading-relaxed">{post.excerpt}</p>
                  </div>

                  <div className="border-t border-soft-pink pt-4 flex items-center justify-between">
                    <a href="#blog" className="text-sm font-semibold text-rose-blush hover:text-gold-accent transition-colors">
                      Read more
                    </a>
                    <a
                      href="#blog"
                      aria-label={`Read ${post.title}`}
                      className="w-9 h-9 rounded-full bg-rose-blush text-cream-white flex items-center justify-center text-sm font-bold hover:bg-gold-accent transition-colors"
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

      {/* 13. HELP BANNER & FOOTER */}
      <footer className="bg-rose-blush text-cream-white">
        {/* Top Help Bar */}
        <div className="bg-cream-white/10 border-b border-cream-white/15 py-14">
          <div className="max-w-5xl mx-auto px-4 md:px-6 text-center space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold">We are here to help you.</h3>
            <div className="grid sm:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="Name:"
                className="px-4 py-3.5 rounded-sm bg-cream-white text-gold-accent placeholder:text-rose-blush text-sm focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email:"
                className="px-4 py-3.5 rounded-sm bg-cream-white text-gold-accent placeholder:text-rose-blush text-sm focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone:"
                className="px-4 py-3.5 rounded-sm bg-cream-white text-gold-accent placeholder:text-rose-blush text-sm focus:outline-none"
              />
              <button
                type="button"
                className="bg-cream-white text-gold-accent px-6 py-3.5 rounded-sm font-semibold text-sm hover:bg-soft-pink transition-colors cursor-pointer"
              >
                Send Message +
              </button>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
            {/* About */}
            <div className="space-y-4">
              <h4 className="font-bold text-lg">About</h4>
              <p className="text-cream-white/85 leading-relaxed">
                Bringing gentle, reliable, and sparkling clean spaces to homes and businesses every day.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                {["t", "f", "p", "ig"].map((icon) => (
                  <a
                    key={icon}
                    href="#contact"
                    aria-label={icon}
                    className="w-9 h-9 rounded-full bg-cream-white/15 hover:bg-gold-accent text-cream-white text-xs font-bold flex items-center justify-center transition-colors"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-lg mb-4">Links</h4>
              <ul className="space-y-2.5 text-cream-white/85">
                <li><a href="#about" className="hover:text-soft-pink transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-soft-pink transition-colors">Meet Our Team</a></li>
                <li><a href="#services" className="hover:text-soft-pink transition-colors">What We Do</a></li>
                <li><a href="#projects" className="hover:text-soft-pink transition-colors">Our Pricing</a></li>
                <li><a href="#contact" className="hover:text-soft-pink transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Lates Blog */}
            <div>
              <h4 className="font-bold text-lg mb-4">Lates Blog</h4>
              <div className="space-y-4">
                {[
                  { date: "28 Jan, 2024", title: "Professional Sparkle Home Cleaning" },
                  { date: "26 Jan, 2024", title: "Eco-Safe Deep Kitchen Care" },
                ].map((item) => (
                  <a key={item.date} href="#blog" className="flex items-center gap-3 group">
                    <div className="w-16 h-14 rounded-sm bg-soft-pink/40 border border-cream-white/25 flex items-center justify-center shrink-0">
                      <SparkleIcon className="w-6 h-6 text-gold-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-gold-accent font-semibold">{item.date}</p>
                      <p className="text-sm font-medium text-cream-white group-hover:text-soft-pink transition-colors leading-snug">
                        {item.title}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-bold text-lg mb-4">Newsletter</h4>
              <p className="text-cream-white/85 mb-4 leading-relaxed">
                Subscribe our newsletter to get our latest update &amp; news
              </p>
              <div className="flex items-center bg-cream-white/15 border border-cream-white/25 rounded-sm p-1.5">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-3 py-2 bg-transparent text-cream-white placeholder:text-cream-white/75 text-xs focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Subscribe"
                  className="bg-cream-white text-gold-accent w-10 h-9 rounded-sm text-sm font-bold hover:bg-soft-pink transition-colors shrink-0 flex items-center justify-center cursor-pointer"
                >
                  &#9993;
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-cream-white/20 mt-12 pt-6 text-center text-xs text-cream-white/80">
            &copy; 2026 Pretty Little Sparkles. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
