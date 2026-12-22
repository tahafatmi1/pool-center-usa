import Link from "next/link";
import { Logo } from "./site-header";
import NewsletterForm from "./newsletter-form";

export default function SiteFooter() {
  return (
    <footer className="bg-[#041c33] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <div className="rounded-2xl bg-white p-4 inline-block"><Logo /></div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              America&apos;s friendliest pool supply & service company. 120+ stores nationwide, 2M+ happy pool owners, and free expert water testing every day since 1998.
            </p>
            <div className="mt-4 flex gap-2">
              {["FB", "IG", "YT", "TT", "X"].map((s) => (
                <span key={s} aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-black">{s}</span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="text-amber-400">★★★★★</span>
              <span><b className="text-white">4.9/5</b> from 48,000+ reviews</span>
            </div>
          </div>
          <div>
            <h4 className="font-black text-white uppercase text-sm tracking-wider">Shop</h4>
            <ul className="mt-3 text-sm">
              <li><Link href="/shop/pool-chemicals" className="inline-block py-1.5 hover:text-cyan-300">Pool Chemicals</Link></li>
              <li><Link href="/shop/pool-equipment" className="inline-block py-1.5 hover:text-cyan-300">Equipment</Link></li>
              <li><Link href="/shop/pool-cleaners" className="inline-block py-1.5 hover:text-cyan-300">Automatic Cleaners</Link></li>
              <li><Link href="/shop/pool-covers" className="inline-block py-1.5 hover:text-cyan-300">Covers & Reels</Link></li>
              <li><Link href="/shop/maintenance" className="inline-block py-1.5 hover:text-cyan-300">Cleaning & Testing</Link></li>
              <li><Link href="/shop/floats-toys" className="inline-block py-1.5 hover:text-cyan-300">Floats & Toys</Link></li>
              <li><Link href="/deals" className="inline-block py-1.5 text-amber-300 font-bold hover:text-amber-200">🔥 Deals & Clearance</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-white uppercase text-sm tracking-wider">Services & Help</h4>
            <ul className="mt-3 text-sm">
              <li><Link href="/services" className="inline-block py-1.5 hover:text-cyan-300">Pool Services & Repair</Link></li>
              <li><Link href="/water-testing" className="inline-block py-1.5 hover:text-cyan-300">Free Water Testing</Link></li>
              <li><Link href="/pool-school" className="inline-block py-1.5 hover:text-cyan-300">Pool School Guides</Link></li>
              <li><Link href="/stores" className="inline-block py-1.5 hover:text-cyan-300">Find a Store</Link></li>
              <li><Link href="/about" className="inline-block py-1.5 hover:text-cyan-300">About Us</Link></li>
              <li><Link href="/contact" className="inline-block py-1.5 hover:text-cyan-300">Contact & Support</Link></li>
              <li><Link href="/faq" className="inline-block py-1.5 hover:text-cyan-300">FAQs & Shipping</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-white uppercase text-sm tracking-wider">Get $15 Off + Pool Tips</h4>
            <p className="mt-2 text-sm text-slate-400">Join 400,000 subscribers. Weekly water-care tips + exclusive deals.</p>
            <NewsletterForm />
            <div className="mt-4 rounded-2xl bg-white/5 p-4 text-sm">
              <p className="font-bold text-white">📞 Pool Pros Hotline</p>
              <a href="tel:+18005550199" className="inline-block py-1 text-xl font-black text-amber-300">1-800-555-0199</a>
              <p className="text-xs text-slate-400">7 days a week • 8AM–8PM ET • Se habla español</p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row">
          <p>© 2026 Pool Center USA. All rights reserved. • Privacy • Terms • Accessibility • Price Match Promise</p>
          <p>Mockup concept for client presentation • Prices & availability may vary by store</p>
        </div>
      </div>
    </footer>
  );
}
