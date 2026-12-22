import type { Metadata } from "next";
import ServiceForm from "./service-form";

export const metadata: Metadata = { title: "Pool Services — Cleaning, Repair, Installation & Green-to-Clean", description: "Certified pool pros: weekly cleaning from $99/mo, equipment install & repair, green-to-clean rescue, openings/closings, leak detection. Licensed, bonded & insured." };

const SERVICES = [
  { icon: "🧽", title: "Weekly Pool Cleaning", price: "from $99/mo", desc: "Skim, vacuum, brush, empty baskets, test + balance water, equipment check. Same certified tech, photo report every visit.", points: ["Chemicals included option", "Salt & chlorine pools", "Skip weeks anytime"] },
  { icon: "🔧", title: "Equipment Repair & Install", price: "from $89 visit", desc: "Pumps, filters, heaters, salt cells, automation, lights & leaks. Most repairs done same-day from stocked trucks.", points: ["Licensed, bonded & insured", "2-yr labor warranty", "Free install quotes"] },
  { icon: "✨", title: "Green-to-Clean Rescue", price: "from $249", desc: "Swamp-green to swim-ready in 24–48 hrs — guaranteed. Shock, algaecide, vacuum-to-waste, filter clean + balance.", points: ["24–48 hr guarantee", "Before/after photos", "30-day algae warranty"] },
  { icon: "🍂", title: "Opening & Closing", price: "from $199", desc: "Spring openings, winterizations, safety & winter cover installs, freeze protection for equipment.", points: ["Cover cleaning included", "Plumbing blowout", "Startup chemistry"] },
  { icon: "🌊", title: "Salt System Conversion", price: "from $899 installed", desc: "Convert any pool to silky salt water in ~2 hrs. Includes system, salt, install, startup + first-year cell check.", points: ["Save ~$600/yr", "Softer on skin & eyes", "5-yr cell warranty"] },
  { icon: "🔍", title: "Leak Detection", price: "from $299", desc: "Acoustic + pressure testing pinpoints leaks within inches — pools, spas, plumbing & liners.", points: ["Non-invasive testing", "Same-day patch", "Insurance reports"] },
];

export default function ServicesPage() {
  return (
    <main>
      <div className="hero-waves text-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Licensed • Bonded • Insured • 4.9★ rated</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-black md:text-5xl">Pool Pros Who Treat Your Pool Like Their Own</h1>
          <p className="mt-3 max-w-xl text-cyan-100">450+ certified techs • 120+ stocked trucks • 60,000+ services/year. Upfront pricing, texted ETAs, photo reports.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="card-hover rounded-3xl border bg-white p-6">
              <span className="text-4xl">{s.icon}</span>
              <h2 className="mt-2 text-xl font-black text-[#062a44]">{s.title}</h2>
              <p className="text-sm font-black text-cyan-600">{s.price}</p>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              <ul className="mt-3 space-y-1 text-sm">{s.points.map((pt) => <li key={pt}>✓ {pt}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-6 rounded-[2rem] bg-slate-100 p-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black text-[#062a44]">Book a Service in 30 Seconds</h2>
            <p className="mt-1 text-sm text-slate-600">We confirm by text within 15 minutes (8AM–8PM ET). Emergency? Call <a href="tel:+18005550199" className="font-black text-cyan-700">1-800-555-0199</a>.</p>
            <div className="mt-4 space-y-2 text-sm font-semibold">
              <div className="rounded-2xl bg-white p-4">① Choose service + preferred day → ② Get upfront price by text → ③ Track your tech live → ④ Pay after you&apos;re happy</div>
            </div>
          </div>
          <ServiceForm />
        </div>
      </div>
    </main>
  );
}
