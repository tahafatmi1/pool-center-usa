"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 7.95;
  const total = subtotal + shipping;
  const [placed, setPlaced] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", state: "", zip: "" });
  const input = "rounded-xl border px-4 py-2.5 text-sm outline-none focus:border-cyan-500 w-full";

  if (placed) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-6xl">🎉</p>
        <h1 className="mt-3 text-3xl font-black text-[#062a44]">Order {placed} confirmed!</h1>
        <p className="mt-2 text-slate-600">Confirmation sent to {form.email || "your email"}. Pickup ready in ~2 hrs • Ships in 1 business day. Our pool pros will call if anything needs a second look.</p>
        <Link href="/shop" className="mt-5 inline-block rounded-full bg-[#062a44] px-7 py-3 font-bold text-white">Keep shopping →</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black text-[#062a44]">Secure Checkout</h1>
      <p className="text-sm text-slate-500">Mockup checkout — no real payment is processed.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <form
          className="rounded-3xl border bg-white p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            // Mockup: no backend — simulate an order and generate a demo order number.
            await new Promise((r) => setTimeout(r, 600));
            setLoading(false);
            setPlaced("PCU-" + Math.floor(100000 + Math.random() * 900000));
            clear();
          }}
        >
          <h2 className="font-black text-lg">Contact & Shipping</h2>
          <div className="mt-3 grid gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input required placeholder="Full name *" aria-label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
              <input required placeholder="Email *" aria-label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
            </div>
            <input placeholder="Phone" aria-label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={input} />
            <input required placeholder="Street address *" aria-label="Street address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={input} />
            <div className="grid grid-cols-3 gap-3">
              <input required placeholder="City *" aria-label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={input} />
              <input required placeholder="ST *" aria-label="ST" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className={input} />
              <input required placeholder="ZIP *" aria-label="ZIP" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className={input} />
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm">
              <p className="font-black">Payment (demo)</p>
              <p className="text-slate-500">Card fields disabled in mockup — click Place Order to simulate.</p>
            </div>
            <button disabled={loading || items.length === 0} className="rounded-full bg-amber-400 py-3.5 font-black text-[#041c33] hover:bg-amber-300 disabled:opacity-50">
              {loading ? "Placing order…" : `Place Order — $${total.toFixed(2)}`}
            </button>
          </div>
        </form>
        <div className="h-fit rounded-3xl border bg-white p-6">
          <h2 className="font-black">Items ({items.length})</h2>
          <div className="mt-3 space-y-2 text-sm">
            {items.map((i) => <div key={i.slug} className="flex justify-between gap-2"><span className="line-clamp-1">{i.qty}× {i.name}</span><b>${(i.qty * i.price).toFixed(2)}</b></div>)}
            {items.length === 0 && <p className="text-slate-500">Cart is empty. <Link href="/shop" className="font-bold text-cyan-700">Shop →</Link></p>}
          </div>
          <div className="mt-3 border-t pt-3 text-sm space-y-1">
            <div className="flex justify-between"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
            <div className="flex justify-between"><span>Shipping</span><b>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</b></div>
            <div className="flex justify-between text-lg font-black"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </main>
  );
}
