import type { Metadata } from "next";

export const metadata: Metadata = { title: "About Pool Center USA — Swim Happy Since 1998", description: "120+ stores, 2M+ happy pool owners, free water testing, price-match promise and certified pro services since 1998." };

export default function AboutPage() {
  return (
    <main>
      <div className="hero-waves text-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Our story</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-black md:text-5xl">Swim Happy Since 1998 — The Pool Store That Actually Helps</h1>
          <p className="mt-3 max-w-xl text-cyan-100">Started as one Phoenix shop with a free water-test station. Today: 120+ stores, 450+ certified techs, 2M+ pool owners — same promise: honest advice, fair prices, crystal water.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-4 text-center md:grid-cols-4">
          {[["120+", "Stores nationwide"], ["2M+", "Happy pool owners"], ["60K+", "Services per year"], ["4.9★", "Average rating"]].map(([a, b]) => (
            <div key={b} className="rounded-3xl border bg-white p-6"><p className="text-4xl font-black text-[#062a44]">{a}</p><p className="text-sm font-bold text-slate-500">{b}</p></div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white border p-8">
            <h2 className="text-2xl font-black text-[#062a44]">Why families choose us over big-box stores</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              <li>🧪 <b>Free 60-second computer water testing</b> — 10-point analysis + printed plan, no appointment, no pressure.</li>
              <li>💰 <b>Price-match promise</b> — find it cheaper (even Amazon), we match + beat by 5%.</li>
              <li>🔧 <b>Free cleaner repairs in-store</b> — buy any cleaner here, tune-ups are free for life.</li>
              <li>🛠️ <b>Licensed pros, upfront pricing</b> — texted ETAs, photo reports, 2-yr labor warranty.</li>
              <li>🌱 <b>Energy & water savers</b> — variable-speed pumps, cartridge filters & salt systems that cut bills 70%+.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-[#062a44] p-8 text-white">
            <h2 className="text-2xl font-black">Our promise (in writing)</h2>
            <p className="mt-3 text-cyan-100 text-sm leading-relaxed">If we test your water, we&apos;ll only recommend what you actually need. If we service your pool, we&apos;ll text before, photo after, and guarantee the work. If you buy from us, you get 30-day returns and lifetime advice — free, forever.</p>
            <p className="mt-4 font-black">— Mike & Dana Carter, Founders</p>
            <p className="text-xs text-cyan-300">Phoenix, Arizona • Pool owners since 1987</p>
          </div>
        </div>
      </div>
    </main>
  );
}
