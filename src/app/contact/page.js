"use client";

import React, { useState } from "react";
import Link from "next/link";

const SERVICES = [
  "Residential Epoxy",
  "Commercial Epoxy",
  "Industrial Epoxy",
  "Garage Floor Coatings",
  "Restroom Flooring",
  "Custom Epoxy Designs",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICES[0],
    sqft: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-white text-neutral-950 pb-20 antialiased">
      {/* Top Hero Image Banner */}
      <section className="relative h-[320px] sm:h-[380px] w-full overflow-hidden bg-neutral-950 flex items-end">
        <img
          src="/images/heroimg/Residential%20Epoxy.jpg"
          alt="Contact Houston Epoxy Pros"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/45 to-transparent" />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-9 text-white space-y-2.5">
          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-neutral-200 max-w-lg">
            Fast estimates and direct scheduling across Greater Houston.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="tel:8324883344"
              className="inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white transition-colors"
            >
              Call (832) 488-3344
            </a>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-neutral-950/70 hover:bg-white hover:text-neutral-950 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Split Contact Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-neutral-200 shadow-sm">
          {/* Brand Orange Left Desk */}
          <div className="lg:col-span-5 bg-[#f64d0e] text-white p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] font-black uppercase tracking-[0.22em] text-white/85 block">
                Houston Epoxy Pros
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                Built to Last. Designed to Impress
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                Share your floor type and approximate square footage. Our crew
                responds quickly with honest recommendations.
              </p>

              <div className="space-y-3 pt-2 text-sm font-bold">
                <a
                  href="tel:8324883344"
                  className="block rounded-2xl border border-white/30 bg-white/10 hover:bg-white/20 px-4 py-3 transition-colors"
                >
                  Phone: (832) 488-3344
                </a>
                <a
                  href="mailto:houstoncoatingpros@gmail.com"
                  className="block rounded-2xl border border-white/30 bg-white/10 hover:bg-white/20 px-4 py-3 transition-colors break-all"
                >
                  Email: houstoncoatingpros@gmail.com
                </a>
                <div className="rounded-2xl border border-white/30 bg-white/10 px-4 py-3">
                  Area: Houston, Texas
                </div>
              </div>
            </div>

            <div className="border-t border-white/25 pt-5 space-y-2">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/85">
                Core Services
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SERVICES.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/30 px-3 py-1 text-[11px] font-semibold text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* White Consultation Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9">
            {submitted ? (
              <div className="h-full flex flex-col justify-center space-y-4 py-8">
                <span className="inline-flex w-fit rounded-full bg-[#f64d0e]/10 text-[#f64d0e] px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                  Request Received
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-neutral-950">
                  Thanks, {form.name || "friend"}!
                </h3>
                <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
                  We have noted your{" "}
                  <strong className="text-neutral-950">{form.service}</strong>{" "}
                  request. For immediate scheduling, call{" "}
                  <a
                    href="tel:8324883344"
                    className="font-bold text-[#f64d0e] underline"
                  >
                    (832) 488-3344
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      phone: "",
                      email: "",
                      service: SERVICES[0],
                      sqft: "",
                      message: "",
                    });
                  }}
                  className="w-fit rounded-full bg-neutral-950 hover:bg-[#f64d0e] text-white px-6 py-3 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f64d0e]">
                    Project Inquiry
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-950">
                    Request Your Estimate
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-800">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-950 focus:border-[#f64d0e] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-800">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(832) 000-0000"
                      className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-950 focus:border-[#f64d0e] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-800">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-950 focus:border-[#f64d0e] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-800">
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 focus:border-[#f64d0e] focus:outline-none"
                    >
                      {SERVICES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-800">
                    Approx. Sq. Ft.
                  </label>
                  <input
                    type="text"
                    name="sqft"
                    value={form.sqft}
                    onChange={handleChange}
                    placeholder="e.g., 600 sq ft"
                    className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-950 focus:border-[#f64d0e] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-800">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your concrete condition, finish preference, or timeline..."
                    className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-950 focus:border-[#f64d0e] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-8 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-[0_12px_28px_rgba(246,77,14,0.28)] transition-colors cursor-pointer"
                >
                  Submit Estimate Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}