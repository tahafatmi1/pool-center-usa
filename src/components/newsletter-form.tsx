"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="mt-3 flex overflow-hidden rounded-full bg-white p-1"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!email.includes("@")) return;
        // Mockup: no backend — simulate a short network round trip.
        setLoading(true);
        await new Promise((r) => setTimeout(r, 400));
        setLoading(false);
        setDone(true);
      }}
    >
      {done ? (
        <p className="w-full px-4 py-2 text-sm font-bold text-emerald-600">🎉 You&apos;re in! Check inbox for $15 off.</p>
      ) : (
        <>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" className="w-full bg-transparent px-4 text-sm text-slate-900 outline-none" type="email" required />
          <button className="shrink-0 rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-black text-white hover:bg-cyan-600" disabled={loading}>
            {loading ? "…" : "Get $15"}
          </button>
        </>
      )}
    </form>
  );
}
