"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const GALLERY_ITEMS = [
  {
    id: "01",
    title: "Residential Garage",
    category: "Residential",
    finish: "Charcoal & Orange Metallic Flake",
    image: "/images/why-usimg/Residential%20Garage.jpg",
    alt: "Residential garage with charcoal and orange metallic flake epoxy floor",
    href: "/services/garage-floor-coatings",
    spanClass: "md:col-span-7",
  },
  {
    id: "02",
    title: "Commercial Space",
    category: "Commercial",
    finish: "Light Grey Polished Epoxy",
    image: "/images/why-usimg/Commercial%20Space.jpg",
    alt: "Commercial retail space with light grey polished epoxy flooring",
    href: "/services/commercial-epoxy",
    spanClass: "md:col-span-5",
  },
  {
    id: "03",
    title: "Industrial Facility",
    category: "Industrial",
    finish: "Heavy-Duty Grey Warehouse Coat",
    image: "/images/why-usimg/Industrial%20Facility.jpg",
    alt: "Industrial warehouse with durable grey epoxy coated floor",
    href: "/services/industrial-epoxy",
    spanClass: "md:col-span-5",
  },
  {
    id: "04",
    title: "Custom Design",
    category: "Custom",
    finish: "Metallic Copper & Bronze Swirl",
    image: "/images/why-usimg/Custom%20Design.png",
    alt: "Custom high-gloss metallic copper and bronze swirling epoxy floor design",
    href: "/services/custom-epoxy-designs",
    spanClass: "md:col-span-7",
  },
];

function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function ExpandIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
      />
    </svg>
  );
}

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-white text-neutral-950 border-b border-neutral-200 select-none antialiased"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-8 bg-[#f64d0e]" />
              <span className="text-xs font-black uppercase tracking-[0.22em] text-[#f64d0e]">
                Our Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-[-0.03em] leading-[1.04] text-neutral-950">
              A Gallery of{" "}
              <span className="text-[#f64d0e]">Glossy Results</span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed max-w-2xl">
              Real finishes from across Houston — mirror-shine coatings built to take a beating and still look brand new.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-6 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-[0_10px_24px_rgba(246,77,14,0.24)] active:scale-[0.98] transition-all"
            >
              <span>Request Similar Finish</span>
              <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Architectural Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelectedIndex(idx)}
              className={`${item.spanClass} group relative h-[320px] sm:h-[390px] lg:h-[440px] rounded-3xl overflow-hidden bg-neutral-950 border border-neutral-200/90 hover:border-[#f64d0e] transition-all cursor-pointer shadow-[0_10px_32px_rgba(0,0,0,0.06)]`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Contrast Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 group-hover:via-black/20 transition-colors" />

              {/* Top Bar */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-neutral-950 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f64d0e]" />
                  {item.category}
                </span>

                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950/80 border border-white/15 font-mono text-xs font-black text-[#f64d0e]">
                    {item.id}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950/80 border border-white/15 text-white group-hover:bg-[#f64d0e] group-hover:border-[#f64d0e] transition-colors">
                    <ExpandIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-300 truncate">
                    {item.finish}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-[#f64d0e] transition-colors">
                    {item.title}
                  </h3>
                  <div className="h-[2.5px] w-12 bg-[#f64d0e] group-hover:w-24 transition-all duration-300" />
                </div>

                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f64d0e] text-white group-hover:bg-white group-hover:text-neutral-950 transition-colors shadow-lg">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Prev / Next / Esc */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl overflow-hidden bg-neutral-950 border border-white/15 text-white shadow-2xl"
            >
              <div className="relative h-[280px] sm:h-[440px] w-full bg-black">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  className="h-full w-full object-cover object-center"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) =>
                        (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous project"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 border border-white/20 text-white hover:bg-[#f64d0e] hover:border-[#f64d0e] transition-colors cursor-pointer"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next project"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 border border-white/20 text-white hover:bg-[#f64d0e] hover:border-[#f64d0e] transition-colors cursor-pointer"
                >
                  ›
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close preview"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 border border-white/20 text-white hover:bg-[#f64d0e] hover:border-[#f64d0e] transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f64d0e]">
                    {selectedItem.category} · {selectedItem.finish}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300">
                    {selectedItem.alt}
                  </p>
                </div>

                <Link
                  href={selectedItem.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-6 py-3 text-xs font-black uppercase tracking-wider text-white shrink-0 transition-colors"
                >
                  <span>View Service</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}