"use client";
import { useState } from "react";
import { STORES } from "@/lib/data";

export default function StoresPage() {
  const [q, setQ] = useState("");
  const list = STORES.filter((s) => (s.name + s.city + s.state + s.zip).toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black text-[#062a44]">📍 Find Your Pool Center USA Store</h1>
      <p className="mt-2 text-slate-600">120+ stores nationwide • Free water testing • Same-day pickup • Free cleaner checkups.</p>
      <input aria-label="Search stores by city, state or ZIP" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search city, state or ZIP — e.g. Dallas, FL, 85018…" className="mt-5 w-full rounded-full border-2 px-6 py-3 text-sm outline-none focus:border-cyan-500" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {list.map((s) => (
          <div key={s.name} className="rounded-3xl border bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-[#062a44]">{s.name}</h2>
                <p className="text-sm text-slate-600">{s.address}, {s.city}, {s.state} {s.zip}</p>
                <p className="mt-1 text-sm font-bold text-cyan-700">{s.phone}</p>
                <p className="text-xs text-slate-500">🕘 {s.hours}</p>
                <p className="mt-1 text-xs font-bold text-emerald-600">✓ {s.services}</p>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">Open today</span>
            </div>
            <div className="mt-4 flex gap-2">
              <a href={`https://maps.google.com/?q=${encodeURIComponent(s.address + " " + s.city)}`} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-[#062a44] py-2.5 text-center text-sm font-bold text-white">Directions →</a>
              <a href={`tel:${s.phone}`} className="flex-1 rounded-full border py-2.5 text-center text-sm font-bold">Call store</a>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="py-10 text-center font-bold text-slate-500">No stores found — try another city or call 1-800-555-0199.</p>}
    </main>
  );
}
