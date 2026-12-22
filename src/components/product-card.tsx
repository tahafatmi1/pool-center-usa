"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px]">
      <span className="text-amber-400">{"★".repeat(Math.round(rating))}</span>
      <span className="font-bold text-slate-700">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const discount = p.compareAtPrice ? Math.round((1 - p.price / p.compareAtPrice) * 100) : 0;
  return (
    <div className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <Link href={`/product/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        {p.badge && <span className="absolute left-3 top-3 rounded-full bg-[#062a44] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white">{p.badge}</span>}
        {discount > 0 && <span className="absolute right-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-black text-white">-{discount}%</span>}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-600">{p.brand}</p>
        <Link href={`/product/${p.slug}`} className="mt-1 line-clamp-2 min-h-[2.6em] text-[15px] font-bold leading-snug text-[#062a44] hover:text-cyan-700">
          {p.name}
        </Link>
        <div className="mt-1.5 flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs text-slate-500">({p.reviewsCount.toLocaleString()})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-xl font-black text-[#062a44]">${p.price.toFixed(2)}</span>
          {p.compareAtPrice && <span className="text-sm text-slate-400 line-through">${p.compareAtPrice.toFixed(2)}</span>}
        </div>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => add({ slug: p.slug, name: p.name, price: p.price, image: p.image })}
            className="flex-1 rounded-full bg-[#062a44] py-2.5 text-sm font-black text-white transition hover:bg-cyan-600"
          >
            Add to Cart
          </button>
          <Link href={`/product/${p.slug}`} className="grid w-11 place-items-center rounded-full border font-bold hover:bg-slate-50" aria-label="View">
            →
          </Link>
        </div>
        <p className="mt-2 text-center text-[11px] font-semibold text-emerald-600">✓ In Stock • Free pickup today</p>
      </div>
    </div>
  );
}
