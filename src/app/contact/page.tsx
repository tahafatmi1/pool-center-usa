"use client";
import { useState } from "react";

export default function ContactPage() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "Order help", message: "" });
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black text-[#062a44]">Contact Us — Real Humans, Fast Answers</h1>
      <p className="mt-2 text-slate-600">Hotline <a href="tel:+18005550199" className="font-black text-cyan-700">1-800-555-0199</a> (7 days, 8AM–8PM ET) • Live chat in stores • Email replies within 4 hrs.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          {[
            ["📞", "Call a Pool Pro", "1-800-555-0199 — orders, chemistry & emergencies"],
            ["🏪", "Visit a Store", "120+ locations • free water testing • same-day pickup"],
            ["🔧", "Book Service", "Cleaning, repair, installs — text confirmation in 15 min"],
            ["📦", "Orders & Shipping", "Track, returns & price-match — 30-day easy returns"],
          ].map(([i, t, d]) => (
            <div key={t} className="flex gap-3 rounded-2xl border bg-white p-4"><span className="text-2xl">{i}</span><div><p className="font-black">{t}</p><p className="text-sm text-slate-600">{d}</p></div></div>
          ))}
        </div>
        <form
          className="rounded-3xl border bg-white p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            // Mockup: no backend — simulate a short network round trip.
            await new Promise((r) => setTimeout(r, 400));
            setLoading(false);
            setDone(true);
          }}
        >
          {done ? (
            <div className="py-10 text-center"><p className="text-5xl">✉️</p><p className="mt-2 text-xl font-black">Message sent!</p><p className="text-sm text-slate-600">We&apos;ll reply within 4 business hours.</p></div>
          ) : (
            <div className="grid gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input required placeholder="Full name *" aria-label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
                <input required placeholder="Email *" aria-label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input placeholder="Phone (optional)" aria-label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none" />
                <select aria-label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm">
                  {["Order help", "Water chemistry question", "Service booking", "Price match", "Returns", "Wholesale / Trade", "Other"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <textarea required placeholder="How can we help? *" aria-label="How can we help?" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
              <button disabled={loading} className="rounded-full bg-[#062a44] py-3 font-black text-white hover:bg-cyan-600">{loading ? "Sending…" : "Send Message →"}</button>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
