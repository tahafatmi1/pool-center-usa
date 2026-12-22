import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import ProductCard from "@/components/product-card";
import AddToCart from "./add-to-cart";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return { title: "Product" };
  return { title: p.name, description: p.shortDescription };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const cat = CATEGORIES.find((c) => c.slug === p.categorySlug);
  const related = PRODUCTS.filter((x) => x.categorySlug === p.categorySlug && x.slug !== p.slug).slice(0, 4);
  const fallback = related.length ? related : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.shortDescription,
    brand: { "@type": "Brand", name: p.brand },
    offers: { "@type": "Offer", priceCurrency: "USD", price: p.price, availability: "https://schema.org/InStock" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewsCount },
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-xs font-bold text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/shop" className="hover:underline">Shop</Link> / {cat && <Link href={`/shop/${cat.slug}`} className="hover:underline">{cat.name}</Link>} / {p.name.slice(0, 40)}…</p>
      <div className="mt-4 grid gap-8 lg:grid-cols-2">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.name} className="aspect-[4/3] w-full rounded-3xl object-cover shadow" />
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">✓ In stock<br />Pickup today</div>
            <div className="rounded-2xl bg-cyan-50 p-3 text-cyan-700">🚚 Free ship $75+<br />Arrives in 2–4 days</div>
            <div className="rounded-2xl bg-amber-50 p-3 text-amber-700">↩ 30-day returns<br />No hassle</div>
          </div>
        </div>
        <div>
          {p.badge && <span className="rounded-full bg-[#062a44] px-3 py-1 text-[11px] font-black uppercase text-white">{p.badge}</span>}
          <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-600">{p.brand}</p>
          <h1 className="mt-1 text-3xl font-black leading-tight text-[#062a44]">{p.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="text-amber-400 text-lg">{"★".repeat(Math.round(p.rating))}</span>
            <b>{p.rating.toFixed(1)}</b>
            <span className="text-slate-500">({p.reviewsCount.toLocaleString()} verified reviews)</span>
          </div>
          <p className="mt-3 text-slate-700">{p.shortDescription}</p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl font-black text-[#062a44]">${p.price.toFixed(2)}</span>
            {p.compareAtPrice && (
              <>
                <span className="text-lg text-slate-400 line-through">${p.compareAtPrice.toFixed(2)}</span>
                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-black text-red-600">Save ${(p.compareAtPrice - p.price).toFixed(2)}</span>
              </>
            )}
          </div>
          <AddToCart product={{ slug: p.slug, name: p.name, price: p.price, image: p.image }} />
          <ul className="mt-5 space-y-2 rounded-2xl bg-slate-50 p-5 text-sm">
            {p.details.map((d) => <li key={d} className="flex gap-2"><span className="text-emerald-500 font-black">✓</span><span>{d}</span></li>)}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border bg-white p-7">
          <h2 className="text-xl font-black">Full Description</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{p.description}</p>
          <h3 className="mt-5 font-black">How to use</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">Always test water first (free in-store). Add product with pump running, wait 15–30 min between chemicals, and retest before swimming. Store sealed, cool & dry, away from kids and pets. See label for full safety directions.</p>
        </div>
        <div className="rounded-3xl bg-[#062a44] p-7 text-white">
          <h3 className="font-black text-lg">💧 Not sure? Get a free water test</h3>
          <p className="mt-1 text-sm text-cyan-100">Bring a sample — we&apos;ll tell you exactly how much of this you need (or if you need it at all).</p>
          <div className="mt-4 flex gap-2">
            <Link href="/water-testing" className="rounded-full bg-white px-5 py-2.5 text-sm font-black text-[#062a44]">How it works</Link>
            <Link href="/stores" className="rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-bold">Find store</Link>
          </div>
          <p className="mt-4 border-t border-white/10 pt-3 text-xs text-cyan-200">📞 Questions? Call pool pros: 1-800-555-0199 (7 days)</p>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-black text-[#062a44]">You may also like</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fallback.map((r) => <ProductCard key={r.slug} p={r} />)}
      </div>
    </main>
  );
}
