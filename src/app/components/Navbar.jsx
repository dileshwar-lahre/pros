"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const BRAND_COLOR = "#f64d0e";

const MORE_SERVICES = [
  {
    title: "Residential Epoxy",
    desc: "Home & patio slab coatings",
    href: "/services/residential-epoxy",
  },
  {
    title: "Commercial Epoxy",
    desc: "Retail, office & showroom floors",
    href: "/services/commercial-epoxy",
  },
  {
    title: "Industrial Epoxy",
    desc: "Warehouse & plant systems",
    href: "/services/industrial-epoxy",
  },
  {
    title: "Garage Floor Coatings",
    desc: "Polyaspartic & epoxy finishes",
    href: "/services/garage-floor-coatings",
  },
  {
    title: "Custom Epoxy Designs",
    desc: "Metallic & custom blends",
    href: "/services/custom-epoxy-designs",
  },
];

const DESKTOP_MIDDLE = [
  { label: "Gallery", href: "/#gallery" },
  { label: "Blog", href: "/blog" },
];

const MOBILE_LINKS = [
  { label: "Why Us", href: "/#why-us", icon: "award" },
  { label: "Gallery", href: "/#gallery", icon: "gallery" },
  { label: "Reviews", href: "/#reviews", icon: "reviews" },
  { label: "Blog", href: "/blog", icon: "blog" },
];

function MenuGrayIcon({ type, className = "h-4.5 w-4.5 text-neutral-500 shrink-0" }) {
  switch (type) {
    case "services":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "award":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "gallery":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      );
    case "reviews":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "blog":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case "more":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "contact":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    default:
      return null;
  }
}

function ChevronDownIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

function PhoneIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function MenuIcon({ className = "h-6 w-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.3} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h12M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [moreServicesOpen, setMoreServicesOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMoreServicesOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMoreServicesOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-[0_4px_25px_rgba(0,0,0,0.04)] select-none transition-opacity duration-150 ${
          isOpen ? "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto" : "opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo + Compact Brand Text */}
          <Link
            href="/#top"
            onClick={() => {
              setMoreServicesOpen(false);
              setIsOpen(false);
            }}
            className="flex items-center gap-3 shrink-0 group active:scale-95 transition-transform"
          >
            <img
              src="/images/poxylogo.png"
              alt="Houston Epoxy Pros Logo"
              className="h-11 w-11 md:h-12 md:w-12 rounded-full object-contain border border-neutral-200 bg-white"
            />
            <div className="leading-[1.05]">
              <span className="block text-base md:text-[15px] lg:text-[17px] font-black tracking-[-0.025em] text-black uppercase group-hover:text-[#f64d0e] transition-colors">
                Houston Epoxy
              </span>
              <span className="mt-0.5 block text-[10px] font-extrabold tracking-[0.22em] text-[#f64d0e] uppercase">
                Pros
              </span>
            </div>
          </Link>

          {/* Desktop Center Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            <Link
              href="/#services"
              onClick={() => setMoreServicesOpen(false)}
              className="group relative py-1.5 text-[15px] font-bold tracking-[-0.01em] text-neutral-800 hover:text-black transition-colors"
            >
              Services
              <span
                className="absolute left-0 bottom-0 h-[2.5px] w-0 rounded-full transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: BRAND_COLOR }}
              />
            </Link>

            {DESKTOP_MIDDLE.map((item) => {
              const isRouteActive =
                item.href.startsWith("/") &&
                !item.href.startsWith("/#") &&
                pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreServicesOpen(false)}
                  className="group relative py-1.5 text-[15px] font-bold tracking-[-0.01em] text-neutral-700 hover:text-black transition-colors"
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[2.5px] rounded-full transition-all duration-300 ${
                      isRouteActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    style={{ backgroundColor: BRAND_COLOR }}
                  />
                </Link>
              );
            })}

            {/* More Services (Click mega menu — NO desktop backdrop blur) */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={moreServicesOpen}
                aria-haspopup="true"
                onClick={() => setMoreServicesOpen((prev) => !prev)}
                className="group relative inline-flex items-center gap-1.5 py-1.5 text-[15px] font-bold tracking-[-0.01em] text-neutral-800 hover:text-black transition-colors cursor-pointer"
              >
                <span>More Services</span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-neutral-500 transition-transform duration-200 ${
                    moreServicesOpen ? "rotate-180 text-black" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-[2.5px] rounded-full transition-all duration-300 ${
                    moreServicesOpen || pathname?.startsWith("/services")
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                  style={{ backgroundColor: BRAND_COLOR }}
                />
              </button>
            </div>

            <Link
              href="/contact"
              onClick={() => setMoreServicesOpen(false)}
              className="group relative py-1.5 text-[15px] font-bold tracking-[-0.01em] text-neutral-700 hover:text-black transition-colors"
            >
              Contact
              <span
                className={`absolute left-0 bottom-0 h-[2.5px] rounded-full transition-all duration-300 ${
                  pathname?.startsWith("/contact") ? "w-full" : "w-0 group-hover:w-full"
                }`}
                style={{ backgroundColor: BRAND_COLOR }}
              />
            </Link>
          </nav>

          {/* Desktop Phone CTA (Brand color rounded circle) + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+18324883344"
              className="hidden md:inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-neutral-50 pl-1.5 pr-4 py-1.5 text-sm font-extrabold text-black hover:border-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-200 group"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f64d0e] text-white shrink-0">
                <PhoneIcon className="h-3.5 w-3.5" />
              </span>
              <span>(832) 488-3344</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMoreServicesOpen(false);
                setIsOpen((prev) => !prev);
              }}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="md:hidden p-2.5 text-[#f64d0e] bg-[#f64d0e]/10 hover:bg-[#f64d0e]/15 active:scale-90 rounded-full transition-all focus:outline-none cursor-pointer"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Desktop More Services Mega Menu */}
        <AnimatePresence>
          {moreServicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-neutral-200 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500">
                    Core Services
                  </span>
                  <div className="flex items-center gap-5">
                    <Link
                      href="/#reviews"
                      onClick={() => setMoreServicesOpen(false)}
                      className="text-xs font-bold text-neutral-700 hover:text-[#f64d0e]"
                    >
                      Reviews
                    </Link>
                    <Link
                      href="/#why-us"
                      onClick={() => setMoreServicesOpen(false)}
                      className="text-xs font-bold text-neutral-600 hover:text-[#f64d0e]"
                    >
                      Why Us
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMoreServicesOpen(false)}
                      className="text-xs font-bold text-neutral-400 hover:text-black cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {MORE_SERVICES.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={() => setMoreServicesOpen(false)}
                      className="group flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-neutral-50/60 hover:bg-white hover:border-neutral-900 p-4 transition-all"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-neutral-950 group-hover:text-[#f64d0e] transition-colors">
                          {service.title}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">
                          {service.desc}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-end">
                        <ArrowRightIcon className="h-4 w-4 text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MOBILE RIGHT-SIDE DRAWER MENU + FOCUS BG BLUR */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-2xl md:hidden"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 230 }}
              aria-label="Mobile Navigation"
              className="fixed top-0 right-0 h-dvh w-[86%] max-w-[330px] bg-white border-l border-neutral-200 z-[60] flex flex-col justify-between md:hidden shadow-[-20px_0_50px_rgba(0,0,0,0.22)] overflow-y-auto"
            >
              <div>
                {/* Drawer Header matched to h-20 navbar height */}
                <div className="h-20 px-5 flex items-center justify-between border-b border-neutral-200">
                  <Link
                    href="/#top"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <img
                      src="/images/poxylogo.png"
                      alt="Houston Epoxy Pros Logo"
                      className="h-10 w-10 rounded-full object-contain border border-neutral-200 bg-white"
                    />
                    <div className="leading-[1.05]">
                      <span className="block text-[14px] font-black tracking-tight text-black uppercase">
                        Houston Epoxy
                      </span>
                      <span className="mt-0.5 block text-[10px] font-extrabold tracking-[0.22em] text-[#f64d0e] uppercase">
                        Pros
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="text-[#f64d0e] bg-[#f64d0e]/10 hover:bg-[#f64d0e]/15 p-2 rounded-full active:scale-90 transition-all cursor-pointer"
                  >
                    <CloseIcon />
                  </button>
                </div>

                {/* Phone Menu Links */}
                <nav className="p-5 space-y-3">
                  <div className="flex flex-col gap-1">
                    <Link
                      href="/#services"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-neutral-900 hover:bg-neutral-50 transition-all"
                    >
                      <span className="flex items-center gap-3 text-base font-extrabold tracking-tight">
                        <MenuGrayIcon type="services" />
                        Services
                      </span>
                      <ArrowRightIcon className="h-4 w-4 text-neutral-400" />
                    </Link>

                    {MOBILE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-neutral-900 hover:bg-neutral-50 transition-all"
                      >
                        <span className="flex items-center gap-3 text-base font-extrabold tracking-tight">
                          <MenuGrayIcon type={item.icon} />
                          {item.label}
                        </span>
                        <ArrowRightIcon className="h-4 w-4 text-neutral-400" />
                      </Link>
                    ))}

                    {/* More Services Accordion */}
                    <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 overflow-hidden mt-1">
                      <button
                        type="button"
                        aria-expanded={mobileMoreOpen}
                        onClick={() => setMobileMoreOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between px-3.5 py-3 text-base font-extrabold text-neutral-950 cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <MenuGrayIcon type="more" />
                          More Services
                        </span>
                        <ChevronDownIcon
                          className={`h-4 w-4 text-neutral-500 transition-transform ${
                            mobileMoreOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {mobileMoreOpen && (
                        <div className="px-2.5 pb-2.5 space-y-1 border-t border-neutral-200/70 pt-2">
                          {MORE_SERVICES.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-bold text-neutral-700 hover:bg-white hover:text-black"
                            >
                              <span>{service.title}</span>
                              <ArrowRightIcon className="h-3.5 w-3.5 text-neutral-400" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Contact */}
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-neutral-900 hover:bg-neutral-50 transition-all"
                    >
                      <span className="flex items-center gap-3 text-base font-extrabold tracking-tight">
                        <MenuGrayIcon type="contact" />
                        Contact
                      </span>
                      <ArrowRightIcon className="h-4 w-4 text-neutral-400" />
                    </Link>
                  </div>

                  {/* Direct Dispatch */}
                  <div className="rounded-2xl bg-neutral-950 text-white p-4 space-y-2.5 border border-neutral-800">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                        Direct Dispatch
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#f64d0e]" />
                    </div>
                    <a
                      href="tel:+18324883344"
                      onClick={() => setIsOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f64d0e] px-4 py-3 text-sm font-black text-white hover:bg-[#dc420a] active:scale-[0.98] transition-all"
                    >
                      <PhoneIcon className="h-4 w-4 shrink-0" />
                      <span>(832) 488-3344</span>
                    </a>
                  </div>
                </nav>
              </div>

              <div className="px-5 py-4 text-center border-t border-neutral-200">
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                  © 2026 Houston Epoxy Pros
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}