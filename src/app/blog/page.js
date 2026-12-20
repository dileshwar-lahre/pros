import Link from "next/link";
import { BLOG_POSTS } from "../../data/blogs";

export const metadata = {
  title: "Blog | Houston Epoxy Pros",
  description:
    "Guides on residential, commercial, industrial, garage, and custom epoxy flooring in Houston, TX.",
};

export default function BlogIndexPage() {
  return (
    <main className="bg-white text-neutral-950 pb-20 antialiased">
      {/* Top Hero */}
      <section className="relative h-[320px] sm:h-[380px] w-full overflow-hidden bg-neutral-950 flex items-end">
        <img
          src="/images/heroimg/Residential%20Epoxy.jpg"
          alt="Houston Epoxy Pros Blog"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/50 to-transparent" />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 text-white space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em]">
            Epoxy Flooring Blog
          </h1>
          <p className="text-sm sm:text-base text-neutral-200 max-w-lg">
            Practical guides on prep, coatings, and maintenance for Houston properties.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="tel:8324883344"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-neutral-950/75 hover:bg-white hover:text-neutral-950 px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white transition-colors"
            >
              Call (832) 488-3344
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-6 py-2.5 text-xs font-black uppercase tracking-wider text-white transition-colors"
            >
              Free Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Blogs Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl border border-neutral-200 bg-neutral-50 overflow-hidden flex flex-col justify-between hover:border-[#f64d0e]/60 transition-colors"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-neutral-950">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-neutral-950/85 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#f64d0e]">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  <p className="text-[11px] font-semibold text-neutral-500">
                    {post.date} · {post.readTime}
                  </p>
                  <h2 className="text-lg font-black tracking-tight text-neutral-950 leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#f64d0e] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#f64d0e] hover:underline"
                >
                  Read Article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}