"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    title: "Residential Epoxy",
    tagline: "Home Living Spaces",
    description:
      "Transform home floors with durable, glossy coatings that resist stains and wear.",
    image: "/images/heroimg/Residential%20Epoxy.jpg",
    alt: "Bright modern Houston home living room with glossy light grey polished epoxy floor",
    href: "/services/residential-epoxy",
  },
  {
    number: "02",
    title: "Commercial Epoxy",
    tagline: "Retail & Offices",
    description:
      "Seamless, professional finishes for retail and office spaces.",
    image: "/images/heroimg/Commercial%20Epoxy.jpg",
    alt: "Commercial retail space with light grey polished epoxy flooring",
    href: "/services/commercial-epoxy",
  },
  {
    number: "03",
    title: "Industrial Epoxy",
    tagline: "Warehouses & Plants",
    description:
      "Heavy-duty floors built for warehouses and facilities.",
    image: "/images/heroimg/Industrial%20Epoxy.jpg",
    alt: "Industrial warehouse with durable grey epoxy coated floor",
    href: "/services/industrial-epoxy",
  },
  {
    number: "04",
    title: "Garage Floor Coatings",
    tagline: "Flake & Polyurea Systems",
    description:
      "Mirror-finish garage floors that stand up to tires, oil, and heat.",
    image: "/images/heroimg/Garage%20Floor%20Coatings.jpg",
    alt: "Premium glossy epoxy-coated garage floor with metallic flake finish",
    href: "/services/garage-floor-coatings",
  },
  {
    number: "05",
    title: "Restroom Flooring",
    tagline: "Seamless & Hygienic",
    description:
      "Seamless, hygienic, easy-clean restroom surfaces.",
    image: "/images/heroimg/Restroom%20Flooring.jpg",
    alt: "Clean modern commercial restroom with seamless glossy epoxy floor",
    href: "/services/commercial-epoxy",
  },
  {
    number: "06",
    title: "Custom Epoxy Designs",
    tagline: "Metallic & Custom Colors",
    description:
      "Bright, attractive custom color options and metallic flake finishes.",
    image: "/images/heroimg/Custom%20Epoxy%20Designs.png",
    alt: "Custom high-gloss metallic copper and bronze swirling epoxy floor design",
    href: "/services/custom-epoxy-designs",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 bg-neutral-50 text-neutral-950 border-b border-neutral-200 select-none antialiased"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-left max-w-4xl space-y-2.5"
        >
          <span className="text-xs sm:text-[13px] font-black uppercase tracking-[0.22em] text-[#f64d0e] block">
            Our Services
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black uppercase tracking-tight text-neutral-950 leading-[1.06]">
            Epoxy Flooring for Every Space
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 font-medium tracking-wide max-w-2xl leading-relaxed pt-1">
            From single-car garages to industrial facilities — we deliver premium coatings built to last across the greater Houston area.
          </p>
        </motion.div>

        {/* 6 Architectural Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.number}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl border border-neutral-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_rgba(246,77,14,0.14)] hover:border-[#f64d0e] transition-all flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* Image Top */}
                <Link
                  href={service.href}
                  className="relative block h-48 sm:h-52 w-full overflow-hidden bg-neutral-950"
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute top-3.5 right-3.5 text-xs font-mono font-black text-white tracking-wider px-2.5 py-1 rounded-lg bg-neutral-950/85 border border-[#f64d0e]/60">
                    {service.number}
                  </span>
                </Link>

                {/* Text Content */}
                <div className="p-6 sm:p-7 space-y-3">
                  <div>
                    <p className="text-[11px] font-black text-[#f64d0e] uppercase tracking-[0.16em]">
                      {service.tagline}
                    </p>
                    <h3 className="text-xl font-black text-neutral-950 uppercase tracking-tight leading-snug mt-1 group-hover:text-[#f64d0e] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm font-medium text-neutral-600 leading-relaxed pt-2.5 border-t border-neutral-100">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Brand Colored Card Action */}
              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                <Link
                  href={service.href}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#f64d0e] hover:bg-[#dc420a] text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-[0_8px_20px_rgba(246,77,14,0.22)] transition-all active:scale-[0.98] group/btn"
                >
                  <span>Explore Service</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}