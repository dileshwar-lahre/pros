"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const TRUST_BULLETS = [
  "100% Satisfaction Guarantee",
  "Free, no-obligation estimates",
  "5-star Houston workmanship",
];

const SERVICES = [
  "Residential Epoxy Flooring",
  "Commercial Epoxy Flooring",
  "Industrial Epoxy Flooring",
  "Garage Floor Coatings",
  "Restroom Flooring",
  "Custom Epoxy Designs",
  "Free Estimate",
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

function CheckIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    serviceNeeded: "",
    projectDetails: "",
    agreeToContact: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 bg-neutral-50 text-neutral-950 border-b border-white select-none antialiased"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl overflow-hidden shadow-[0_14px_45px_rgba(0,0,0,0.08)] border border-white grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Brand Orange Desk (White Text & Borders) */}
          <div className="lg:col-span-5 bg-[#f64d0e] text-white p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-8 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/15 blur-3xl"
            />

            <div className="relative z-10 space-y-3.5">
              <div className="inline-flex items-center gap-2">
                <span className="h-[2px] w-7 bg-white" />
                <span className="text-[11px] font-black uppercase tracking-[0.22em] text-white">
                  Contact Us
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.03em] leading-[1.06] text-white">
                Ready for a Floor That{" "}
                <span className="text-white underline decoration-white/60 underline-offset-4">
                  Lasts?
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-white/95 leading-relaxed max-w-sm">
                Get a free, no-obligation estimate for your home, retail, or industrial floor.
              </p>

              <ul className="space-y-2 pt-2">
                {TRUST_BULLETS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 border border-white text-white">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Action Cards */}
            <div className="relative z-10 space-y-3 pt-4 border-t border-white">
              <a
                href="tel:8324883344"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-white text-[#f64d0e] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <PhoneIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-white/90 block">
                    Call Direct
                  </span>
                  <p className="text-sm font-extrabold text-white truncate">
                    (832) 488-3344
                  </p>
                </div>
              </a>

              <a
                href="mailto:houstoncoatingpros@gmail.com"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/15 border border-white text-white flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#f64d0e] transition-colors">
                  <MailIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-white/90 block">
                    Email
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    houstoncoatingpros@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 border border-white">
                <div className="w-9 h-9 rounded-xl bg-white/15 border border-white text-white flex items-center justify-center shrink-0">
                  <PinIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-white/90 block">
                    Service Area
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    Houston, Texas
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Estimate Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 lg:p-10 flex flex-col justify-center">
            <div className="max-w-2xl w-full mx-auto space-y-5">
              <div className="border-b border-neutral-100 pb-4">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950">
                  Get Your Free Estimate
                </h3>
                <p className="text-xs text-neutral-500 font-semibold mt-1">
                  Fast response · No obligation
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Row 1: Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="text-[11px] font-black uppercase tracking-wider text-neutral-800 block"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      required
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 rounded-xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-[#f64d0e] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-[11px] font-black uppercase tracking-wider text-neutral-800 block"
                    >
                      Phone *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="(832) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 rounded-xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-[#f64d0e] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Email & Service Needed */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-[11px] font-black uppercase tracking-wider text-neutral-800 block"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 rounded-xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-[#f64d0e] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="serviceNeeded"
                      className="text-[11px] font-black uppercase tracking-wider text-neutral-800 block"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="serviceNeeded"
                      name="serviceNeeded"
                      required
                      value={formData.serviceNeeded}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 rounded-xl border border-neutral-200 text-sm text-neutral-950 focus:outline-none focus:border-[#f64d0e] transition-colors cursor-pointer"
                    >
                      <option value="" disabled>
                        Select a service…
                      </option>
                      {SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Project Details */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="projectDetails"
                    className="text-[11px] font-black uppercase tracking-wider text-neutral-800 block"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="projectDetails"
                    name="projectDetails"
                    rows={3}
                    placeholder="Approx. sq ft, floor condition, finish preference, or timeline..."
                    value={formData.projectDetails}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 rounded-xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-[#f64d0e] transition-colors resize-none"
                  />
                </div>

                {/* Checkbox */}
                <div className="flex items-center gap-2.5 pt-0.5">
                  <input
                    id="agreeToContact"
                    type="checkbox"
                    name="agreeToContact"
                    required
                    checked={formData.agreeToContact}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-neutral-300 accent-[#f64d0e] cursor-pointer"
                  />
                  <label
                    htmlFor="agreeToContact"
                    className="text-xs font-medium text-neutral-600 cursor-pointer"
                  >
                    I agree to be contacted regarding my free estimate.
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#f64d0e] hover:bg-[#dc420a] text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl shadow-[0_10px_24px_rgba(246,77,14,0.28)] transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span>Get My Free Estimate</span>
                    <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {submitted && (
                    <span className="text-xs font-bold text-emerald-700">
                      Request received — we&apos;ll reach out shortly.
                    </span>
                  )}
                </div>

                {/* Footer Line */}
                <p className="pt-2 border-t border-neutral-100 text-[11px] text-neutral-500 font-medium">
                  Free estimates · No obligation · 100% satisfaction guarantee
                </p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}