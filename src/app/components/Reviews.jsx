"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const REVIEWS = [
  {
    number: "01",
    initial: "M",
    name: "Marcus T.",
    role: "Homeowner · Spring, TX",
    quote:
      "My garage floor looks like a showroom. The orange metallic flake is unreal — neighbors keep asking who did it. Fast, clean, and the crew was professional start to finish.",
  },
  {
    number: "02",
    initial: "D",
    name: "Diana R.",
    role: "Retail Owner · Houston",
    quote:
      "They coated our 4,000 sq ft retail space in two days. Seamless, glossy, and easy to clean. The free estimate was honest and the final price matched exactly.",
  },
  {
    number: "03",
    initial: "J",
    name: "James K.",
    role: "Facility Manager · Pasadena",
    quote:
      "Industrial floor that actually holds up to forklifts and oil. Two years in and it still looks new. Houston Epoxy Pros is the only call we make now.",
  },
  {
    number: "04",
    initial: "S",
    name: "Sofia L.",
    role: "Homeowner · Katy, TX",
    quote:
      "The 100% satisfaction guarantee is real. They came back to touch up one spot without a question. That's how you earn trust. Highly recommend.",
  },
];

function StarIcon({ className = "h-3.5 w-3.5 text-[#f64d0e]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2.7 2.86 5.8 6.4.93-4.63 4.5 1.09 6.37L12 17.3l-5.72 3 1.09-6.37-4.63-4.5 6.4-.93L12 2.7Z" />
    </svg>
  );
}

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

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-20 bg-white text-neutral-950 border-b border-neutral-200 overflow-hidden select-none antialiased"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Compact Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#f64d0e]" />
              <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#f64d0e]">
                Client Reviews
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-[-0.03em] leading-[1.06] text-neutral-950">
              Houston Homeowners &amp; Businesses{" "}
              <span className="text-[#f64d0e]">Love Their Floors</span>
            </h2>

            <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
              Consistent prep, glossy finishes, and honest estimates across Greater Houston.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <span className="text-[11px] font-black uppercase tracking-wider text-neutral-900">
                  5.0 Rating
                </span>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white transition-all active:scale-[0.98]"
              >
                <span>Free Estimate</span>
                <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Right Compact Hairline Rows */}
          <div className="lg:col-span-7 border-t border-neutral-200">
            {REVIEWS.map((review, idx) => (
              <motion.article
                key={review.number}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative border-b border-neutral-200 py-5 sm:py-6 px-2 sm:px-4 transition-colors hover:bg-neutral-950/[0.02]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#f64d0e] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300"
                />

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-black text-[#f64d0e] tracking-widest">
                        {review.number}
                      </span>
                      <span className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon key={i} />
                        ))}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-950 text-[11px] font-black text-white group-hover:bg-[#f64d0e] transition-colors">
                        {review.initial}
                      </span>
                      <span className="text-xs font-black text-neutral-950">
                        {review.name}
                      </span>
                      <span className="hidden sm:inline text-xs text-neutral-500">
                        · {review.role}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  <p className="sm:hidden text-[11px] font-semibold text-neutral-500">
                    {review.role}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}