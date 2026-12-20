import Link from "next/link";

export const metadata = {
  title: "Industrial Epoxy Flooring | Houston Epoxy Pros",
  description:
    "Heavy-duty industrial epoxy coatings for warehouses, plants, and facilities in Houston, TX.",
};

const HIGHLIGHTS = [
  {
    num: "01",
    title: "100% Satisfaction Guarantee",
    desc: "We don't leave until you love your floor. Every project is backed by our complete satisfaction promise.",
  },
  {
    num: "02",
    title: "Bright Custom Color Designs",
    desc: "Stand out with vivid, attractive custom color options and metallic flake finishes tailored to your space.",
  },
  {
    num: "03",
    title: "Quality Workmanship",
    desc: "Proper prep, premium materials, and meticulous installation — the difference shows for years.",
  },
  {
    num: "04",
    title: "Free Estimates",
    desc: "Know your cost upfront with a no-obligation quote. No pressure, no surprises, no hidden fees.",
  },
];

export default function IndustrialEpoxyPage() {
  return (
    <main className="bg-white text-neutral-950 pb-20 antialiased">
      {/* Top Hero Image — Minimal Overlay */}
      <section className="relative h-[380px] sm:h-[440px] w-full overflow-hidden bg-neutral-950 flex items-end">
        <img
          src="/images/heroimg/Industrial%20Epoxy.jpg"
          alt="Industrial Epoxy Flooring in Houston"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent" />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 text-white space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em]">
            Industrial Epoxy Flooring
          </h1>

          <p className="text-sm sm:text-base text-neutral-200 max-w-lg">
            Heavy-duty slabs built for forklifts, impacts, and chemical exposure.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="tel:8324883344"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-neutral-950/75 hover:bg-white hover:text-neutral-950 px-6 py-3 text-xs sm:text-sm font-black uppercase tracking-wider text-white transition-colors"
            >
              Call (832) 488-3344
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-7 py-3 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-[0_12px_28px_rgba(246,77,14,0.35)] transition-colors"
            >
              Free Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
        {/* About This Service */}
        <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-5">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-7 bg-[#f64d0e]" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f64d0e]">
              Built to Last. Designed to Impress
            </span>
          </div>

          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-3xl">
            Houston Epoxy Pros installs industrial-grade epoxy coatings for
            warehouses, manufacturing plants, distribution centers, and
            workshops across Houston — engineered to withstand heavy machinery,
            abrasion, solvents, and continuous operations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-xs font-black uppercase tracking-wider text-[#f64d0e]">
                01 · Loads
              </p>
              <p className="text-sm font-bold text-neutral-950 mt-1">
                Forklift &amp; impact rated
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-xs font-black uppercase tracking-wider text-[#f64d0e]">
                02 · Shield
              </p>
              <p className="text-sm font-bold text-neutral-950 mt-1">
                Chemical &amp; solvent resistance
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-xs font-black uppercase tracking-wider text-[#f64d0e]">
                03 · Layout
              </p>
              <p className="text-sm font-bold text-neutral-950 mt-1">
                Safety striping &amp; zone markings
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="rounded-3xl bg-neutral-950 text-white p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f64d0e] block">
                Why Choose Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Why Facilities Pick Houston Epoxy Pros
              </h2>
            </div>
            <span className="text-xs font-semibold text-neutral-400">
              Houston, Texas
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#f64d0e]/60 p-5 space-y-2.5 transition-colors"
              >
                <span className="font-mono text-xs font-black text-[#f64d0e]">
                  {item.num}
                </span>
                <h3 className="text-sm font-black text-white">{item.title}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-black text-neutral-950">
              Ready to upgrade your facility floor?
            </p>
            <p className="text-xs text-neutral-600 font-medium">
              (832) 488-3344 · houstoncoatingpros@gmail.com
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:8324883344"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-950 px-6 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950 transition-colors"
            >
              Call Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-8 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-[0_12px_28px_rgba(246,77,14,0.28)] transition-colors"
            >
              Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}