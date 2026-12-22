"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { CATEGORIES } from "@/lib/data";

const NAV = [
  { label: "Shop", href: "/shop" },
  { label: "Deals", href: "/deals" },
  { label: "Services", href: "/services" },
  { label: "Pool School", href: "/pool-school" },
  { label: "Stores", href: "/stores" },
  { label: "About", href: "/about" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Pool Center USA home">
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-700 shadow-lg shadow-cyan-500/30">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
          <path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
          <path d="M2 19c2 0 2-1.5 4-1.5S8 19 10 19s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
          <circle cx="12" cy="8" r="4.2" fill="currentColor" stroke="none" opacity={0.95} />
          <path d="M12 4.5c-1.2 1-1.2 2.2 0 3.5 1.2-1.3 1.2-2.5 0-3.5Z" fill="#FFC400" stroke="none" />
        </svg>
        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-amber-400 text-[10px] font-black text-navy-900">★</span>
      </span>
      <span className="leading-none">
        <span className={`block text-[19px] font-black tracking-tight ${light ? "text-white" : "text-[#062a44]"}`}>
          POOL CENTER <span className="text-cyan-500">USA</span>
        </span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.22em] ${light ? "text-cyan-200" : "text-slate-500"}`}>
          Swim Happy • Since 1998
        </span>
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  const { count, subtotal, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);
  const [q, setQ] = useState("");
  const [catOpen, setCatOpen] = useState(false);
  const router = useRouter();
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    setMobile(false);
    router.push(`/shop/?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#041c33] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 overflow-hidden px-4 py-2 text-center text-[12.5px] font-semibold">
          <span className="inline-flex items-center gap-2">
            <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-black text-[#041c33]">SAVE 15%</span>
            <span className="hidden sm:inline">Summer Kickoff Sale — code <b className="text-amber-300">SPLASH15</b> • Free shipping $75+ • Free water testing in-store</span>
            <span className="sm:hidden">Code <b className="text-amber-300">SPLASH15</b> • Free ship $75+</span>
          </span>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <Logo />
          <form
            role="search"
            className="hidden flex-1 items-center overflow-hidden rounded-full border-2 border-[#062a44]/10 bg-slate-100 focus-within:border-cyan-500 md:flex"
            onSubmit={go}
          >
            <input
              aria-label="Search products"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search chlorine, shock, pumps, robots, covers…"
              className="w-full bg-transparent px-5 py-2.5 text-sm outline-none"
            />
            <button className="m-1 rounded-full bg-[#062a44] px-5 py-2 text-sm font-bold text-white hover:bg-cyan-600">Search</button>
          </form>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/stores" className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-[#062a44] hover:bg-slate-100 lg:flex">
              <span>📍</span> Find a Store
            </Link>
            <Link href="/water-testing" className="hidden items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-bold text-cyan-700 hover:bg-cyan-100 xl:flex">
              🧪 Free Water Test
            </Link>
            <button onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`} className="relative flex items-center gap-2 rounded-full bg-[#062a44] px-4 py-2.5 text-sm font-bold text-white hover:bg-cyan-600">
              🛒 Cart
              {count > 0 && <span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-amber-400 px-1 text-xs font-black text-[#041c33]">{count}</span>}
              <span className="hidden text-cyan-200 sm:inline">${subtotal.toFixed(0)}</span>
            </button>
            <button onClick={() => setMobile(!mobile)} className="grid h-10 w-10 place-items-center rounded-full border md:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="mobile-nav">
              {mobile ? "✕" : "☰"}
            </button>
          </div>
        </div>
        <nav className="hidden border-t border-slate-100 md:block">
          <div className="relative mx-auto flex max-w-7xl items-center gap-1 px-4">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className="rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-cyan-50 hover:text-cyan-700">
                {n.label}
              </Link>
            ))}
            <div className="group" onMouseLeave={() => setCatOpen(false)} onKeyDown={(e) => e.key === "Escape" && setCatOpen(false)}>
              <button onClick={() => setCatOpen(!catOpen)} aria-expanded={catOpen} aria-haspopup="true" className="rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-cyan-50">Categories ▾</button>
              <div className={`absolute left-4 top-full z-50 w-[560px] max-w-[calc(100%-2rem)] rounded-2xl border bg-white p-4 shadow-2xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${catOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} href={`/shop/${c.slug}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50">
                      <span className="text-2xl">{c.icon}</span>
                      <span>
                        <span className="block text-sm font-bold">{c.name}</span>
                        <span className="block text-xs text-slate-500">{c.tagline}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/contact" className="ml-auto rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-cyan-50">Contact</Link>
            <a href="tel:+18005550199" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-black text-[#041c33] hover:bg-amber-300">📞 1-800-555-0199</a>
          </div>
        </nav>
        {mobile && (
          <div id="mobile-nav" className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t bg-white px-4 py-3 md:hidden">
            <form role="search" onSubmit={go} className="mb-2 flex overflow-hidden rounded-full border-2 border-[#062a44]/10 bg-slate-100 focus-within:border-cyan-500">
              <input aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="w-full bg-transparent px-4 py-2.5 text-base outline-none" />
              <button className="m-1 rounded-full bg-[#062a44] px-4 py-2 text-sm font-bold text-white">Go</button>
            </form>
            <div className="grid gap-1">
              {[...NAV, { label: "Contact", href: "/contact" }, { label: "Free Water Test", href: "/water-testing" }, ...CATEGORIES.map((c) => ({ label: `${c.icon} ${c.name}`, href: `/shop/${c.slug}` }))].map((n) => (
                <Link key={n.label} href={n.href} onClick={() => setMobile(false)} className="rounded-xl px-3 py-2.5 font-bold hover:bg-slate-100">
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
