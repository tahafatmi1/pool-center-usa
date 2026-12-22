import type { Metadata } from "next";
import ShopResults from "./shop-results";

export const metadata: Metadata = {
  title: "Shop All Pool Supplies — Chemicals, Equipment, Cleaners & More",
  description: "Shop 2,000+ pool supplies: chlorine tabs, shock, salt systems, pumps, filters, robotic cleaners, covers, floats. Free shipping $75+.",
};

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <ShopResults />
    </main>
  );
}
