"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const PILLARS = [
  {
    number: "01",
    title: "100% Satisfaction Guarantee",
    description:
      "We don't leave until you love your floor. Every project is backed by our complete satisfaction promise.",
  },
  {
    number: "02",
    title: "Bright Custom Color Designs",
    description:
      "Stand out with vivid, attractive custom color options and metallic flake finishes tailored to your space.",
  },
  {
    number: "03",
    title: "Quality Workmanship",
    description:
      "Proper prep, premium materials, and meticulous installation — the difference shows for years.",
  },
  {
    number: "04",
    title: "Free Estimates",
    description:
      "Know your cost upfront with a no-obligation quote. No pressure, no surprises, no hidden fees.",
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

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative py-20 sm:py-28 bg-neutral-950 text-white border-b border-white/10 overflow-hidden select-none antialiased"
    >
      {/* Subtle architectural grid & single orange spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[380px] w-[380px] rounded-full bg-[#f64d0e]/12 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-8 bg-[#f64d0e]" />
              <span className="text-xs font-black uppercase tracking-[0.22em] text-[#f64d0e]">
                Why Houston Chooses Us
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-[-0.035em] leading-[1.02]">
              <span className="block text-white">Built to Last.</span>
              <span className="block text-[#f64d0e]">Designed to Impress</span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-md">
              Houston Epoxy Pros delivers premium epoxy floor coatings with standout results for homeowners and businesses across Houston. Durable, low-maintenance, and unmistakably premium.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-7 py-4 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-[0_14px_34px_rgba(246,77,14,0.32)] active:scale-[0.98] transition-all"
              >
                <span>Get Your Free Estimate</span>
                <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Right Editorial List (No heavy boxes, clean hairline rows) */}
          <div className="lg:col-span-7 border-t border-white/15">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative border-b border-white/15 py-7 sm:py-8 px-2 sm:px-4 transition-colors hover:bg-white/[0.025]"
              >
                {/* Left brand accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#f64d0e] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300"
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-7">
                  <span className="font-mono text-sm sm:text-base font-black text-[#f64d0e] tracking-widest shrink-0">
                    {pillar.number}
                  </span>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-[#f64d0e] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed max-w-xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}