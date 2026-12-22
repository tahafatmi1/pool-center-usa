import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/data";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return BLOG_POSTS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = BLOG_POSTS.find((x) => x.slug === slug);
  if (!b) return { title: "Guide" };
  return { title: b.title, description: b.excerpt };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.slug === slug);
  if (!post) notFound();
  const others = BLOG_POSTS.filter((b) => b.slug !== slug).slice(0, 2);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-xs font-bold text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/pool-school" className="hover:underline">Pool School</Link> / {post.category}</p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-[#062a44] md:text-4xl">{post.title}</h1>
      <p className="mt-2 text-sm font-semibold text-slate-500">{post.category} • {post.readMinutes} min read • Updated Dec 2026 • By Pool Center USA Water Lab</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image} alt={post.title} className="mt-5 aspect-[21/9] w-full rounded-3xl object-cover" />
      <article className="prose mt-6 max-w-none whitespace-pre-line text-[17px] leading-relaxed text-slate-800">{post.content}</article>
      <div className="mt-8 rounded-3xl bg-[#062a44] p-7 text-white">
        <h3 className="text-xl font-black">Still unsure? Get a free water test 🧪</h3>
        <p className="text-sm text-cyan-100">Bring a sample to any store — 60-second computer analysis + printed dosing plan.</p>
        <div className="mt-3 flex gap-2">
          <Link href="/stores" className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-black text-[#041c33]">Find a store</Link>
          <Link href="/shop/pool-chemicals" className="rounded-full bg-white px-5 py-2.5 text-sm font-black text-[#062a44]">Shop chemicals</Link>
        </div>
      </div>
      <h3 className="mt-10 text-xl font-black">Keep learning</h3>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {others.map((o) => (
          <Link key={o.slug} href={`/pool-school/${o.slug}`} className="rounded-2xl border bg-white p-4 font-bold hover:border-cyan-400">{o.title} →</Link>
        ))}
      </div>
    </main>
  );
}
