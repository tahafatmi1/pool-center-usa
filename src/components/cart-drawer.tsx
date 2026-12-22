"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  if (!open) return null;
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 7.95;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      <aside role="dialog" aria-modal="true" aria-label="Shopping cart" className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b p-5">
          <h3 className="text-lg font-black">Your Cart ({items.reduce((a, i) => a + i.qty, 0)})</h3>
          <button onClick={() => setOpen(false)} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 font-bold">✕</button>
        </div>
        {subtotal < 75 && subtotal > 0 && (
          <div className="bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-800">
            Add ${(75 - subtotal).toFixed(2)} more for <b>FREE shipping</b> 🚚
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-amber-200"><div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${Math.min(100, (subtotal / 75) * 100)}%` }} /></div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-5xl">🏖️</p>
              <p className="mt-3 font-black text-lg">Your cart is empty</p>
              <p className="text-sm text-slate-500">Add chemicals, equipment & floats to get swim-ready.</p>
              <button onClick={() => setOpen(false)} className="mt-4 rounded-full bg-[#062a44] px-6 py-2.5 text-sm font-bold text-white">Start Shopping</button>
            </div>
          )}
          {items.map((i) => (
            <div key={i.slug} className="flex gap-3 rounded-2xl border p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.image} alt={i.name} className="h-16 w-16 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="line-clamp-2 text-sm font-bold">{i.name}</p>
                <p className="text-sm font-black text-cyan-700">${i.price.toFixed(2)}</p>
                <div className="mt-1 flex items-center gap-2">
                  <button onClick={() => setQty(i.slug, i.qty - 1)} aria-label={`Decrease quantity of ${i.name}`} className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 font-bold">−</button>
                  <span className="text-sm font-bold">{i.qty}</span>
                  <button onClick={() => setQty(i.slug, i.qty + 1)} aria-label={`Increase quantity of ${i.name}`} className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 font-bold">+</button>
                  <button onClick={() => remove(i.slug)} aria-label={`Remove ${i.name} from cart`} className="ml-auto text-xs font-bold text-red-500">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="border-t p-5 space-y-2">
            <div className="flex justify-between text-sm"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
            <div className="flex justify-between text-sm"><span>Shipping</span><b>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</b></div>
            <div className="flex justify-between text-lg font-black"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link href="/cart" onClick={() => setOpen(false)} className="rounded-full border py-3 text-center text-sm font-bold">View Cart</Link>
              <Link href="/checkout" onClick={() => setOpen(false)} className="rounded-full bg-amber-400 py-3 text-center text-sm font-black text-[#041c33] hover:bg-amber-300">Checkout →</Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
