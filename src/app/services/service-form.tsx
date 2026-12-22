"use client";
import { useState } from "react";

export default function ServiceForm() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "Weekly Pool Cleaning", message: "" });

  return (
    <form
      className="rounded-3xl bg-white p-6 shadow"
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
        <div className="py-8 text-center"><p className="text-5xl">🎉</p><p className="mt-2 text-xl font-black">Request received!</p><p className="text-sm text-slate-600">A local pro will text you within 15 minutes (8AM–8PM ET).</p></div>
      ) : (
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Full name *" aria-label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
            <input required placeholder="Phone *" aria-label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
          </div>
          <input placeholder="Email" aria-label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
          <select aria-label="Service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none">
            {["Weekly Pool Cleaning", "Equipment Repair & Install", "Green-to-Clean Rescue", "Opening & Closing", "Salt System Conversion", "Leak Detection"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <textarea placeholder="Tell us about your pool (size, issue, preferred day)…" aria-label="Tell us about your pool (size, issue, preferred day)…" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500" />
          <button className="rounded-full bg-amber-400 py-3 font-black text-[#041c33] hover:bg-amber-300" disabled={loading}>{loading ? "Sending…" : "Get My Free Quote →"}</button>
          <p className="text-center text-[11px] text-slate-500">No spam. No obligation. Licensed pros only.</p>
        </div>
      )}
    </form>
  );
}
