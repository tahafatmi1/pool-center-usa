"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function AddToCart({ product }: { product: { slug: string; name: string; price: number; image: string } }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <div className="mt-5">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border px-2 py-1.5">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 font-black">−</button>
          <span className="w-6 text-center font-black">{qty}</span>
          <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 font-black">+</button>
        </div>
        <button onClick={() => add(product, qty)} className="flex-1 rounded-full bg-amber-400 py-3.5 font-black text-[#041c33] hover:bg-amber-300">
          Add {qty} to Cart — ${(product.price * qty).toFixed(2)}
        </button>
      </div>
      <div className="mt-2 flex gap-2">
        <Link href="/checkout" className="flex-1 rounded-full bg-[#062a44] py-3 text-center text-sm font-black text-white">Buy Now →</Link>
        <Link href="/stores" className="flex-1 rounded-full border py-3 text-center text-sm font-bold">📍 Check store stock</Link>
      </div>
    </div>
  );
}
