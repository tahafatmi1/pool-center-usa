import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product-card";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (!c) return { title: "Category" };
  return { title: `${c.name} — Shop Best Sellers & Deals`, description: c.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const list = PRODUCTS.filter((p) => p.categorySlug === slug);
  const all = list.length > 0 ? list : PRODUCTS.slice(0, 4);

  return (
    <main>
      <div className="bg-[#062a44] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <p className="text-xs font-bold text-cyan-300"><Link href="/" className="hover:underline">Home</Link> / <Link href="/shop" className="hover:underline">Shop</Link> / {cat.name}</p>
          <h1 className="mt-2 text-4xl font-black">{cat.icon} {cat.name}</h1>
          <p className="mt-2 max-w-2xl text-cyan-100">{cat.description}</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className={`rounded-full px-4 py-2 text-sm font-bold ${c.slug === slug ? "bg-[#062a44] text-white" : "bg-white border hover:border-cyan-400"}`}>{c.icon} {c.name}</Link>
          ))}
        </div>
        <p className="mt-6 text-sm font-bold text-slate-500">{all.length} products • Free shipping $75+ • In-store pickup today</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {all.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-10 rounded-3xl bg-cyan-50 p-8">
          <h2 className="text-xl font-black text-[#062a44]">{cat.name}: Buying Guide</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {cat.slug === "pool-chemicals" && "Start with sanitizer (tabs or salt), shock weekly, and balance alkalinity → pH → hardness in that order. Bring a sample for a free 10-point test before buying — you'll often need less than you think."}
            {cat.slug === "pool-equipment" && "Size matters: match pump HP and filter sq-ft to your pool gallons. Variable-speed pumps cut energy up to 80% and qualify for rebates. All equipment includes free install quotes and 2-yr labor warranty."}
            {cat.slug === "pool-cleaners" && "Robotic cleaners clean best and cost least to run. Suction cleaners are the budget pick for small pools. Every cleaner bought here gets free in-store repairs for life."}
            {!["pool-chemicals", "pool-equipment", "pool-cleaners"].includes(cat.slug) && "Not sure what fits your pool? Call 1-800-555-0199 or visit any store — our pros measure, recommend and price-match on the spot."}
          </p>
        </div>
      </div>
    </main>
  );
}
