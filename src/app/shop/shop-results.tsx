"use client";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product-card";

function Catalog() {
  const q = useSearchParams().get("q") || "";
  const query = q.toLowerCase().trim();
  const list = query ? PRODUCTS.filter((p) => (p.name + p.description + p.brand).toLowerCase().includes(query)) : PRODUCTS;
  return (
    <>
      <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">Pool Center USA • Full catalog</p>
      <h1 className="mt-1 text-3xl font-black text-[#062a44] sm:text-4xl">{query ? `Results for “${q}” (${list.length})` : "Shop All Pool Supplies"}</h1>
      <p className="mt-2 text-slate-600">Free shipping over $75 • Same-day store pickup • 30-day returns • Price-match promise.</p>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/shop/${c.slug}`} className="flex items-center gap-3 rounded-2xl border bg-white p-3 hover:border-cyan-400">
            <span className="text-2xl" aria-hidden="true">{c.icon}</span>
            <span className="text-sm font-bold">{c.name}</span>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
      {list.length === 0 && <p className="py-16 text-center font-bold text-slate-500">No products found. Try “chlorine”, “robot” or “cover”.</p>}
    </>
  );
}

export default function ShopResults() {
  return (
    <Suspense fallback={<h1 className="text-3xl font-black text-[#062a44] sm:text-4xl">Shop All Pool Supplies</h1>}>
      <Catalog />
    </Suspense>
  );
}
