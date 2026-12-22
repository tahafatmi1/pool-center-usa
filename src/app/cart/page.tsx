"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/product-card";

export default function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 7.95;
  const upsell = PRODUCTS.filter((p) => !items.find((i) => i.slug === p.slug)).slice(0, 4);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black text-[#062a44]">Your Cart</h1>
      {items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-6xl">🏖️</p>
          <p className="mt-3 text-xl font-black">Empty — let&apos;s fix that</p>
          <Link href="/shop" className="mt-4 inline-block rounded-full bg-[#062a44] px-7 py-3 font-bold text-white">Shop best sellers →</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-3">
            {items.map((i) => (
              <div key={i.slug} className="flex gap-4 rounded-3xl border bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.image} alt={i.name} className="h-24 w-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <p className="font-bold">{i.name}</p>
                  <p className="font-black text-cyan-700">${i.price.toFixed(2)} <span className="text-xs font-normal text-slate-500">each</span></p>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => setQty(i.slug, i.qty - 1)} aria-label={`Decrease quantity of ${i.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 font-black">−</button>
                    <span className="font-black">{i.qty}</span>
                    <button onClick={() => setQty(i.slug, i.qty + 1)} aria-label={`Increase quantity of ${i.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 font-black">+</button>
                    <button onClick={() => remove(i.slug)} aria-label={`Remove ${i.name} from cart`} className="ml-auto text-sm font-bold text-red-500">Remove</button>
                  </div>
                </div>
                <p className="font-black">${(i.price * i.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="h-fit rounded-3xl border bg-white p-6">
            <h2 className="font-black text-lg">Order Summary</h2>
            <div className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
              <div className="flex justify-between"><span>Shipping</span><b>{shipping === 0 ? "FREE 🎉" : `$${shipping.toFixed(2)}`}</b></div>
              <div className="flex justify-between border-t pt-2 text-lg font-black"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
            </div>
            <Link href="/checkout" className="mt-4 block rounded-full bg-amber-400 py-3.5 text-center font-black text-[#041c33] hover:bg-amber-300">Checkout Securely →</Link>
            <Link href="/shop" className="mt-2 block rounded-full border py-3 text-center text-sm font-bold">Continue shopping</Link>
            <p className="mt-3 text-center text-xs text-slate-500">🔒 Secure checkout • 30-day returns • Price-match promise</p>
          </div>
        </div>
      )}
      <h2 className="mt-12 text-2xl font-black">Frequently added together</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {upsell.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </main>
  );
}
