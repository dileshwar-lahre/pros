"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const HERO_SLIDES = [
  {
    title: "Residential Epoxy",
    image: "/images/heroimg/Residential%20Epoxy.jpg",
    alt: "Residential epoxy flooring in a modern home",
    href: "/services/residential-epoxy",
  },
  {
    title: "Commercial Epoxy",
    image: "/images/heroimg/Commercial%20Epoxy.jpg",
    alt: "Commercial retail space with light grey polished epoxy flooring",
    href: "/services/commercial-epoxy",
  },
  {
    title: "Industrial Epoxy",
    image: "/images/heroimg/Industrial%20Epoxy.jpg",
    alt: "Industrial warehouse with durable grey epoxy coated floor",
    href: "/services/industrial-epoxy",
  },
  {
    title: "Garage Floor Coatings",
    image: "/images/heroimg/Garage%20Floor%20Coatings.jpg",
    alt: "Premium glossy epoxy-coated garage floor with metallic flake finish",
    href: "/services/garage-floor-coatings",
  },
  {
    title: "Restroom Flooring",
    image: "/images/heroimg/Restroom%20Flooring.jpg",
    alt: "Clean modern commercial restroom with seamless glossy epoxy floor",
    href: "/services/commercial-epoxy",
  },
  {
    title: "Custom Epoxy Designs",
    image: "/images/heroimg/Custom%20Epoxy%20Designs.png",
    alt: "Custom high-gloss metallic copper and bronze swirling epoxy floor design",
    href: "/services/custom-epoxy-designs",
  },
];

const TRUST_ITEMS = [
  { step: "01", title: "100% Satisfaction Guarantee" },
  { step: "02", title: "5-Star Local Workmanship" },
  { step: "03", title: "Free Estimates" },
  { step: "04", title: "Serving Greater Houston" },
];

function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function ChevronLeftIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const current = HERO_SLIDES[activeIndex];

  const goToSlide = useCallback((nextIndex) => {
    const normalized =
      (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
    setIsDeleting(false);
    setTypedText("");
    setActiveIndex(normalized);
  }, []);

  useEffect(() => {
    const fullText = current.title;
    let timeout;

    if (!isDeleting && typedText.length < fullText.length) {
      timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 65);
    } else if (!isDeleting && typedText.length === fullText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 7500);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length - 1));
      }, 35);
    } else {
      setIsDeleting(false);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, current.title]);

  return (
    <section
      id="top"
      className="relative w-full bg-neutral-950 text-white overflow-hidden"
    >
      {/* Main Auto-Changing Hero Viewport */}
      <div className="relative h-[500px] sm:h-[560px] lg:h-[540px] xl:h-[560px] w-full bg-neutral-950 text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Link
              href={current.href}
              aria-label={`Explore ${current.title}`}
              className="block h-full w-full"
            >
              <img
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover object-center"
              />
            </Link>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/20 md:to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Desktop Prev / Next Transparent Controls */}
        <button
          type="button"
          onClick={() => goToSlide(activeIndex - 1)}
          aria-label="Previous slide"
          className="hidden md:flex items-center justify-center absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/25 hover:bg-black/55 border border-white/20 text-white/85 hover:text-white transition-all cursor-pointer"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => goToSlide(activeIndex + 1)}
          aria-label="Next slide"
          className="hidden md:flex items-center justify-center absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/25 hover:bg-black/55 border border-white/20 text-white/85 hover:text-white transition-all cursor-pointer"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>

        {/* Foreground Content (No slide animation) */}
        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end md:justify-center md:items-center md:text-center pb-24 sm:pb-20 md:pb-6">
          <div className="max-w-xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-[-0.03em] leading-[1.03]">
              Houston&apos;s Premium{" "}
              <span className="text-[#f64d0e]">Epoxy Floors</span>
            </h1>

            {/* Borderless Typewriter Category Title */}
            <div className="flex md:justify-center">
              <Link
                href={current.href}
                className="inline-flex items-center min-h-[28px] text-base sm:text-xl font-extrabold tracking-tight text-white hover:text-[#f64d0e] transition-colors"
              >
                <span>{typedText}</span>
                <span className="ml-1 inline-block h-5 w-[2px] bg-[#f64d0e] animate-pulse" />
              </Link>
            </div>

            <div className="pt-1 flex flex-wrap items-center md:justify-center gap-3">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-6 py-3 text-sm font-black text-white hover:bg-white hover:text-neutral-950 active:scale-[0.98] transition-all"
              >
                <span>Explore</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#f64d0e] px-6 py-3 text-sm font-black text-white hover:bg-[#dc420a] active:scale-[0.98] shadow-[0_10px_28px_rgba(246,77,14,0.38)] transition-all"
              >
                <span>Free Estimate</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4 Trust Strip: Thin brand underline on phone only */}
      <div className="bg-neutral-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-5">
          <div className="flex flex-col lg:grid lg:grid-cols-4 gap-y-4 lg:gap-x-6">
            {TRUST_ITEMS.map((item, idx) => {
              const isLast = idx === TRUST_ITEMS.length - 1;

              return (
                <div
                  key={item.step}
                  className="group relative flex items-center gap-3.5 pb-2.5 lg:pb-0 border-b border-[#f64d0e]/55 lg:border-b-0 min-w-0"
                >
                  {/* Vertical connector line on phone */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="lg:hidden absolute left-[17px] top-9 h-7 w-[2px] bg-[#f64d0e]/45"
                    />
                  )}

                  {/* Horizontal connector line on desktop */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute left-9 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#f64d0e]/30"
                    />
                  )}

                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f64d0e] text-xs font-black text-white ring-4 ring-neutral-950 group-hover:scale-105 transition-transform">
                    {item.step}
                  </span>

                  <span className="relative z-10 text-sm font-extrabold text-white whitespace-nowrap truncate">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}