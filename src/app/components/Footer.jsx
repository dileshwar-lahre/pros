"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const SERVICES_LINKS = [
  { label: "Residential Epoxy", href: "/services/residential-epoxy" },
  { label: "Commercial Epoxy", href: "/services/commercial-epoxy" },
  { label: "Industrial Epoxy", href: "/services/industrial-epoxy" },
  { label: "Garage Floor Coatings", href: "/services/garage-floor-coatings" },
  { label: "Restroom Flooring", href: "/services/restroom-flooring" },
  { label: "Custom Epoxy Designs", href: "/services/custom-epoxy-designs" },
];

const QUICK_LINKS = [
  { label: "Why Us", href: "/#why-us" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Free Estimate", href: "/#contact" },
];

function ArrowUpIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 15 7-7 7 7" />
    </svg>
  );
}

function PhoneIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}

function MailIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
  );
}

function PinIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}

export default function Footer() {
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="relative bg-neutral-950 text-white border-t border-white/10 select-none antialiased overflow-hidden">
        {/* Top Brand Accent Strip */}
        <div className="h-[3px] w-full bg-gradient-to-r from-neutral-950 via-[#f64d0e] to-neutral-950" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start"
          >
            {/* Brand + Logo */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/" className="inline-flex items-center gap-3 group">
                <div className="h-12 w-12 rounded-2xl bg-white p-1.5 flex items-center justify-center border border-white/15 group-hover:border-[#f64d0e] transition-colors shrink-0">
                  <img
                    src="/images/poxylogo.png"
                    alt="Houston Epoxy Pros logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <span className="block text-base sm:text-lg font-black uppercase tracking-tight text-white group-hover:text-[#f64d0e] transition-colors">
                    HOUSTON EPOXY PROS
                  </span>
                  <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#f64d0e]">
                    Greater Houston Coatings
                  </span>
                </div>
              </Link>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm">
                Premium epoxy floor coatings built to last — serving homeowners and businesses across the greater Houston area with durable, low-maintenance flooring solutions.
              </p>
            </div>

            {/* Services Pages */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#f64d0e]">
                Services
              </h3>
              <ul className="space-y-2">
                {SERVICES_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm font-medium text-neutral-300 hover:text-white hover:translate-x-0.5 inline-flex items-center transition-all"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#f64d0e]">
                Explore
              </h3>
              <ul className="space-y-2">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-xs sm:text-sm font-medium text-neutral-300 hover:text-white hover:translate-x-0.5 inline-flex items-center transition-all"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#f64d0e]">
                Contact
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-neutral-200">
                <li>
                  <a
                    href="tel:8324883344"
                    className="inline-flex items-center gap-2 hover:text-[#f64d0e] transition-colors font-semibold"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#f64d0e] shrink-0" />
                    <span>(832) 488-3344</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:houstoncoatingpros@gmail.com"
                    className="inline-flex items-start gap-2 hover:text-[#f64d0e] transition-colors font-medium break-all"
                  >
                    <MailIcon className="h-4 w-4 text-[#f64d0e] shrink-0 mt-0.5" />
                    <span>houstoncoatingpros@gmail.com</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-neutral-300">
                  <PinIcon className="h-4 w-4 text-[#f64d0e] shrink-0" />
                  <span>Houston, Texas</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
            <p>© 2026 Houston Epoxy Pros. All rights reserved.</p>

            <div className="flex items-center gap-4">
              <span className="font-semibold text-neutral-300">
                Houston, TX · 100% Satisfaction Guarantee
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#f64d0e] text-white transition-colors cursor-pointer"
              >
                <ArrowUpIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showFloatingTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] text-white shadow-[0_12px_28px_rgba(246,77,14,0.4)] border border-white/20 cursor-pointer active:scale-95 transition-colors"
          >
            <ArrowUpIcon className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}