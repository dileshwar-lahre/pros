import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogBySlug } from "../../../data/blogs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Blog | Houston Epoxy Pros" };

  return {
    title: `${post.title} | Houston Epoxy Pros`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(
    0,
    3
  );

  return (
    <main className="bg-white text-neutral-950 pb-20 antialiased">
      {/* Top Hero Image — Minimal Overlay */}
      <section className="relative h-[380px] sm:h-[440px] w-full overflow-hidden bg-neutral-950 flex items-end">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/50 to-transparent" />

        <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 text-white space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f64d0e]">
            {post.category} · {post.readTime}
          </p>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-tight">
            {post.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-200 max-w-2xl">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="tel:8324883344"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-neutral-950/75 hover:bg-white hover:text-neutral-950 px-6 py-3 text-xs font-black uppercase tracking-wider text-white transition-colors"
            >
              Call (832) 488-3344
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-7 py-3 text-xs font-black uppercase tracking-wider text-white transition-colors"
            >
              Free Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4 text-xs font-bold text-neutral-600">
          <Link href="/blog" className="text-[#f64d0e] hover:underline">
            ← All Blog Posts
          </Link>
          <span>Published {post.date}</span>
        </div>

        <div className="space-y-7">
          {post.sections.map((section, idx) => (
            <div
              key={section.heading}
              className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-2.5"
            >
              <span className="font-mono text-xs font-black text-[#f64d0e]">
                0{idx + 1}
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-950">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {/* Dark CTA Strip */}
        <div className="rounded-3xl bg-neutral-950 text-white p-7 sm:p-9 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f64d0e]">
              Houston Epoxy Pros
            </span>
            <h2 className="text-xl sm:text-2xl font-black">
              Need an On-Site Floor Evaluation?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300">
              (832) 488-3344 · houstoncoatingpros@gmail.com · Houston, TX
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#f64d0e] hover:bg-[#dc420a] px-7 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white transition-colors"
          >
            Free Estimate
          </Link>
        </div>

        {/* Related Posts */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-neutral-950">More Guides</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-2xl border border-neutral-200 hover:border-[#f64d0e] p-5 space-y-1.5 transition-colors"
              >
                <p className="text-[10px] font-black uppercase tracking-wider text-[#f64d0e]">
                  {item.category}
                </p>
                <p className="text-sm font-black text-neutral-950 leading-snug">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}