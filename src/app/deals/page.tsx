import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product-card";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Deals & Clearance — Save up to 40% on Pool Supplies", description: "Weekly pool deals: chlorine, shock, robots, pumps, covers & floats. Stack code SPLASH15 for extra 15% off." };

export default function DealsPage() {
  const deals = PRODUCTS.filter((p) => p.compareAtPrice);
  return (
    <main>
      <div className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center">
          <p className="inline-block rounded-full bg-black/25 px-4 py-1 text-xs font-black uppercase tracking-widest">Ends Sunday midnight</p>
          <h1 className="mt-2 text-4xl font-black md:text-5xl">🔥 Summer Kickoff Sale — Up to 40% Off</h1>
          <p className="mt-2 font-semibold">Stack code <span className="rounded bg-black/30 px-2 py-0.5 font-black">SPLASH15</span> for an extra 15% off chemicals & accessories • Free shipping $75+</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-4 rounded-3xl bg-[#062a44] p-6 text-white md:grid-cols-3">
          {[["Bundle & Save", "Buy 2+ select chemicals, save 10% automatically in cart."], ["Price-Match Promise", "Find it cheaper? We match + beat by 5% — even Amazon."], ["0% Financing", "12-mo 0% APR on equipment & pools over $999."]].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white/10 p-4"><p className="font-black text-amber-300">{t}</p><p className="text-sm text-cyan-100">{d}</p></div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    </main>
  );
}
