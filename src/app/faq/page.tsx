import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQs — Shipping, Returns, Price Match & Water Care", description: "Pool Center USA FAQs: free shipping $75+, 30-day returns, price-match promise, chemical safety, financing and service areas." };

const FAQS = [
  ["How fast is shipping? Is it free?", "Orders ship in 1 business day, arrive in 2–4 days. Shipping is FREE over $75 (otherwise $7.95). Chemicals like liquid chlorine are in-store pickup only for freshness. Same-day pickup available at all 120+ stores."],
  ["What is your return policy?", "30-day easy returns — unused, unopened items with receipt. Return online orders to any store for instant refund. For safety, opened chemicals (muriatic acid, liquid chlorine, cal-hypo) can't be returned — but if we recommended it from a water test and it's wrong, we make it right."],
  ["Do you price-match?", "Yes — our Price-Match Promise matches any identical in-stock item from qualified retailers (including Amazon, Home Depot, Lowe's, Doheny's) and beats it by 5%. Show us the price in-store or call 1-800-555-0199."],
  ["Is water testing really free?", "100% free, no purchase needed, no appointment. 60-second 10-point computer analysis + printed dosing plan. We only recommend what your water actually needs."],
  ["How much chlorine do I need weekly?", "Typical 10,000-gal pool: 1× 3\" tab per week + 1 lb shock weekly + balance pH/alkalinity. Salt pools need less. Bring a sample monthly — needs change with heat, rain and swim load."],
  ["My pool is green — drain or treat?", "Treat! 95% of green pools clear in 24–48 hrs with shock + algaecide + filtration (our $249 Green-to-Clean). Only drain if CYA >100 ppm or TDS is extreme — we'll test free first."],
  ["Do you install equipment?", "Yes — licensed, bonded & insured installers nationwide. Pumps, filters, heaters, salt systems, automation, lights. Free quotes, 2-yr labor warranty, most installs in one visit."],
  ["Do you offer financing?", "Yes — 0% APR for 12 months on purchases over $999 (equipment, pools, covers). Weekly service plans from $99/mo with chemicals-included options."],
];

export default function FaqPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-4xl font-black text-[#062a44]">Help Center & FAQs</h1>
      <p className="mt-2 text-slate-600">Fast answers — or call <a href="tel:+18005550199" className="font-black text-cyan-700">1-800-555-0199</a> (7 days).</p>
      <div className="mt-6 space-y-3">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border bg-white p-5 open:border-cyan-400">
            <summary className="cursor-pointer font-black text-[#062a44]">{q}</summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
