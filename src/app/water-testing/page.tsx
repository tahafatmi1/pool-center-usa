import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Free Pool Water Testing — 10-Point Computer Analysis", description: "Free 60-second AccuBlue water testing in 120+ stores. Chlorine, pH, alkalinity, hardness, CYA, phosphates, salt & metals + printed treatment plan." };

const TESTS = [
  ["Free Chlorine", "2–4 ppm", "Sanitizer power. Low = algae risk; high = irritation."],
  ["Combined Chlorine", "< 0.5 ppm", "Used-up chlorine. High = shock needed."],
  ["pH", "7.4–7.6", "Comfort + efficiency. Off = cloudy, itchy, corrosive."],
  ["Total Alkalinity", "80–120 ppm", "pH buffer. Fix this FIRST."],
  ["Calcium Hardness", "200–400 ppm", "Low etches plaster; high scales heaters."],
  ["Cyanuric Acid (CYA)", "30–50 ppm", "Chlorine sunscreen. Too high = locked chlorine."],
  ["Phosphates", "< 200 ppb", "Algae food. High + low chlorine = bloom."],
  ["Salt / TDS / Metals", "Salt 2700–3400", "For salt pools, staining & scaling checks."],
];

export default function WaterTestingPage() {
  return (
    <main>
      <div className="hero-waves text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center">
          <p className="inline-block rounded-full glass px-4 py-1 text-xs font-black uppercase tracking-widest">Free • 60 seconds • No appointment</p>
          <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-black md:text-5xl">Free Water Testing That Ends Pool Guesswork</h1>
          <p className="mx-auto mt-3 max-w-xl text-cyan-100">10-point computer analysis + printed step-by-step fix. 2M+ tests run — the most trusted water lab in America.</p>
          <div className="mt-5 flex justify-center gap-3">
            <Link href="/stores" className="rounded-full bg-amber-400 px-6 py-3 font-black text-[#041c33]">Find a Store 📍</Link>
            <Link href="/shop/maintenance" className="rounded-full bg-white px-6 py-3 font-black text-[#062a44]">Shop Test Kits</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-black text-[#062a44]">What we test (and what it means)</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {TESTS.map(([t, r, d]) => (
            <div key={t} className="rounded-2xl border bg-white p-4"><p className="font-black">{t} <span className="ml-2 rounded-full bg-cyan-50 px-2 py-0.5 text-xs text-cyan-700">{r}</span></p><p className="mt-1 text-sm text-slate-600">{d}</p></div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 rounded-[2rem] bg-slate-100 p-8 lg:grid-cols-3">
          {[["1️⃣", "Scoop water", "Fill any clean bottle 12\" below surface, away from jets. Bring within 24 hrs."], ["2️⃣", "We analyze", "60-sec computer test + pro review. Get printed plan with exact ounces & doses."], ["3️⃣", "Swim happy", "Buy only what you need (often less!). Retest free anytime."]].map(([i, t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-5"><p className="text-3xl">{i}</p><p className="mt-1 font-black text-lg">{t}</p><p className="text-sm text-slate-600">{d}</p></div>
          ))}
        </div>
      </div>
    </main>
  );
}
