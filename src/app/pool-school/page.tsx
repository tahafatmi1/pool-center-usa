import Link from "next/link";
import { BLOG_POSTS } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pool School — Guides, Dosage Charts & Troubleshooting", description: "Free pool school: chlorine dosing, green pool fixes, salt vs chlorine, openings, cleaners compared & water testing explained." };

export default function PoolSchoolPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">🎓 Free pool education</p>
      <h1 className="mt-1 text-4xl font-black text-[#062a44]">Pool School</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Pro-written guides with exact dosages, charts and videos. Learn in minutes — or bring water to any store and we&apos;ll teach you 1-on-1, free.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((b, i) => (
          <Link key={b.slug} href={`/pool-school/${b.slug}`} className="card-hover overflow-hidden rounded-3xl border bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.image} alt={b.title} loading="lazy" className="h-52 w-full object-cover" />
            <div className="p-5">
              <p className="text-[11px] font-black uppercase tracking-wider text-cyan-600">{b.category} • {b.readMinutes} min read {i === 0 && "• ⭐ Most read"}</p>
              <h2 className="mt-1 text-lg font-black leading-snug text-[#062a44]">{b.title}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{b.excerpt}</p>
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-4 py-1.5 text-sm font-bold">Read guide →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
