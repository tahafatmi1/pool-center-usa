import Link from "next/link";
import { CATEGORIES, PRODUCTS, BLOG_POSTS, STORES, TESTIMONIALS } from "@/lib/data";
import ProductCard from "@/components/product-card";


export default function HomePage() {
  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const deals = [...PRODUCTS].filter((p) => p.compareAtPrice).sort((a, b) => b.compareAtPrice! - b.price - (a.compareAtPrice! - a.price)).slice(0, 4);

  return (
    <main>
      {/* HERO */}
      <section className="hero-waves relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-[13px] font-bold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              120+ stores open today • Free water testing • Same-day pickup
            </div>
            <h1 className="mt-5 text-[clamp(2.4rem,6vw,4.4rem)] font-black leading-[1.02] tracking-tight">
              Crystal-Clear Pool Water, <span className="text-gradient">Without the Guesswork.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-cyan-100/90">
              America&apos;s most loved pool store — premium chemicals, energy-saving equipment, robotic cleaners & certified pro services. Bring us a water sample, we&apos;ll map your perfect treatment in 60 seconds. <b className="text-white">Free.</b>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/shop" className="water-shimmer rounded-full bg-amber-400 px-7 py-3.5 font-black text-[#041c33] hover:bg-amber-300">Shop Best Sellers →</Link>
              <Link href="/water-testing" className="rounded-full border border-white/30 px-7 py-3.5 font-bold hover:bg-white/10">🧪 Free Water Test</Link>
              <Link href="/services" className="rounded-full bg-white px-7 py-3.5 font-black text-[#062a44] hover:bg-cyan-50">Book a Pro 🛠️</Link>
            </div>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              {[
                ["2M+", "Happy pool owners"],
                ["4.9★", "48k verified reviews"],
                ["60-sec", "Free water analysis"],
              ].map(([a, b]) => (
                <div key={b} className="rounded-2xl glass p-3 text-center">
                  <p className="text-2xl font-black text-amber-300">{a}</p>
                  <p className="text-xs font-semibold text-cyan-100">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="float-slow overflow-hidden rounded-[2rem] border-4 border-white/20 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.pexels.com/photos/29702280/pexels-photo-29702280.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Luxury backyard pool" className="h-[460px] w-full object-cover" />
            </div>
            <div className="absolute -left-6 top-8 rounded-2xl bg-white p-4 text-[#062a44] shadow-xl">
              <p className="text-xs font-bold text-slate-500">WATER SCORE TODAY</p>
              <p className="text-3xl font-black text-emerald-500">100/100 ✨</p>
              <p className="text-xs font-semibold">Perfectly balanced</p>
            </div>
            <div className="absolute -bottom-5 right-6 flex items-center gap-3 rounded-2xl bg-white p-4 text-[#062a44] shadow-xl">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-cyan-100 text-xl">🤖</span>
              <div><p className="text-sm font-black">Tornado Pro Robot</p><p className="text-xs text-slate-500">★★★★★ 3,560 reviews • $799</p></div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-black/20">
          <div className="mx-auto flex max-w-7xl gap-8 overflow-x-auto no-scrollbar px-4 py-3 text-[13px] font-bold text-cyan-100">
            {["✓ Free shipping over $75", "✓ Price-match promise", "✓ 30-day easy returns", "✓ Free cleaner repairs in-store", "✓ Financing from 0% APR", "✓ Pro installation nationwide"].map((t) => (
              <span key={t} className="whitespace-nowrap">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">Shop by category</p>
            <h2 className="mt-1 text-3xl font-black tracking-tight text-[#062a44] md:text-4xl">Everything Your Pool Needs</h2>
          </div>
          <Link href="/shop" className="hidden rounded-full border px-5 py-2.5 text-sm font-bold hover:bg-slate-100 md:block">View all →</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className="card-hover group relative overflow-hidden rounded-3xl text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={c.name} loading="lazy" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041c33] via-[#041c33]/40 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <span className="text-2xl">{c.icon}</span>
                <p className="mt-1 text-lg font-black leading-tight">{c.name}</p>
                <p className="text-xs font-semibold text-cyan-200">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-500">★ Customer favorites</p>
              <h2 className="mt-1 text-3xl font-black text-[#062a44] md:text-4xl">This Week&apos;s Best Sellers</h2>
            </div>
            <Link href="/shop" className="rounded-full bg-[#062a44] px-5 py-2.5 text-sm font-bold text-white">Shop all</Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* WATER TEST CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-500 via-sky-600 to-blue-800 text-white lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <p className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-wider">Free • 60 seconds • No appointment</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Bring Us Water. We&apos;ll Bring You Clarity.</h2>
            <p className="mt-3 text-cyan-50">Our AccuBlue lab tests 10 points — chlorine, pH, alkalinity, hardness, CYA, phosphates, salt & metals — then prints your exact step-by-step fix. No upsell pressure, ever.</p>
            <ol className="mt-5 space-y-2 text-sm font-semibold">
              {["1. Scoop pool water in any clean bottle", "2. Visit any of 120+ stores (or order test strips)", "3. Get printed plan + exact dosing in 60 sec"].map((s) => <li key={s} className="rounded-xl bg-white/10 px-4 py-2.5">{s}</li>)}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/water-testing" className="rounded-full bg-white px-6 py-3 font-black text-[#062a44]">How It Works</Link>
              <Link href="/stores" className="rounded-full bg-[#041c33] px-6 py-3 font-bold">Find My Store 📍</Link>
            </div>
          </div>
          <div className="relative min-h-[280px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/8028684/pexels-photo-8028684.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Water testing" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-4 text-[#062a44] backdrop-blur">
              <p className="text-xs font-bold text-slate-500">LAST TEST • PHOENIX STORE • 2 MIN AGO</p>
              <p className="font-black">“Chlorine 1.2 → add 2 tabs • pH 7.8 → 12 oz pH Down. Swim-ready by tonight!”</p>
            </div>
          </div>
        </div>
      </section>

      {/* DEALS */}
      <section className="bg-[#041c33] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">🔥 Limited time — code SPLASH15</p>
              <h2 className="mt-1 text-3xl font-black md:text-4xl">Deals Too Good to Miss</h2>
            </div>
            <Link href="/deals" className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-black text-[#041c33]">All deals</Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deals.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">Pro services nationwide</p>
        <h2 className="mt-1 text-3xl font-black text-[#062a44] md:text-4xl">We Fix, Install & Maintain — So You Just Swim</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { t: "Weekly Cleaning from $99/mo", d: "Skim, vacuum, brush, test + balance + equipment check. Same tech every visit.", i: "🧽", tag: "Most booked" },
            { t: "Equipment Install & Repair", d: "Pumps, filters, heaters, salt systems & automation — licensed, bonded, 2-yr labor warranty.", i: "🔧", tag: "Licensed pros" },
            { t: "Green-to-Clean Rescue $249+", d: "Swamp to swim-ready in 24–48 hrs guaranteed. Algae kill + vacuum + balance included.", i: "✨", tag: "Guaranteed" },
            { t: "Pool Opening / Closing", d: "Spring openings & winterizations with freeze protection, cover install & chemistry.", i: "🍂", tag: "Seasonal" },
            { t: "Leak Detection & Repair", d: "Acoustic + pressure testing finds leaks within inches. Most repairs same-day.", i: "🔍", tag: "Same-day" },
            { t: "Free Pool School Classes", d: "Saturday 10AM in every store: chemistry 101, equipment basics & salt conversion.", i: "🎓", tag: "Free" },
          ].map((s) => (
            <div key={s.t} className="card-hover rounded-3xl border bg-white p-6">
              <div className="flex items-center justify-between"><span className="text-4xl">{s.i}</span><span className="rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-black text-cyan-700">{s.tag}</span></div>
              <h3 className="mt-3 text-lg font-black text-[#062a44]">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.d}</p>
              <Link href="/services" className="mt-4 inline-block rounded-full bg-slate-100 px-5 py-2 text-sm font-bold hover:bg-[#062a44] hover:text-white">Book now →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black text-[#062a44] md:text-4xl">New Season Essentials</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-center text-3xl font-black text-[#062a44] md:text-4xl">Loved by 2 Million Pool Owners</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="rounded-3xl border bg-white p-5">
              <p className="text-amber-400">{"★".repeat(t.rating)}</p>
              <blockquote className="mt-2 text-sm leading-relaxed text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-3 border-t pt-3 text-sm"><b>{t.name}</b><br /><span className="text-slate-500">{t.location} • {t.service}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* POOL SCHOOL */}
      <section className="bg-gradient-to-b from-cyan-50 to-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-black text-[#062a44] md:text-4xl">🎓 Pool School — Learn in Minutes</h2>
            <Link href="/pool-school" className="rounded-full border px-5 py-2.5 text-sm font-bold">All guides</Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((b) => (
              <Link key={b.slug} href={`/pool-school/${b.slug}`} className="card-hover overflow-hidden rounded-3xl bg-white border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt={b.title} loading="lazy" className="h-44 w-full object-cover" />
                <div className="p-5">
                  <p className="text-[11px] font-black uppercase tracking-wider text-cyan-600">{b.category} • {b.readMinutes} min read</p>
                  <h3 className="mt-1 font-black leading-snug text-[#062a44]">{b.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{b.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STORES STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-6 rounded-[2rem] bg-[#062a44] p-8 text-white md:p-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black md:text-4xl">120+ Stores. One Near Your Backyard.</h2>
            <p className="mt-2 text-cyan-100">Same-day pickup, free water testing, free cleaner checkups & local pros who know your water.</p>
            <Link href="/stores" className="mt-5 inline-block rounded-full bg-amber-400 px-6 py-3 font-black text-[#041c33]">Find My Store 📍</Link>
          </div>
          <ul className="space-y-2">
            {STORES.slice(0, 4).map((s) => (
              <li key={s.name} className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm">
                <span><b>{s.name}</b><br /><span className="text-cyan-200">{s.address}, {s.city}</span></span>
                <span className="font-bold text-emerald-300">Open today ✓</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
