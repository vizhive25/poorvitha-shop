import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getCategory, LEGACY_CATEGORY } from "@/lib/shop";
import { listProducts } from "@/lib/catalog";
import Listing from "@/components/Listing";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCategory((await params).slug);
  return c ? { title: c.name, description: `Buy ${c.name.toLowerCase()} online at Poorvitha Mobiles, Bangalore. ${c.blurb}. Genuine products, delivery across India.` } : {};
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ sort?: string; brand?: string; page?: string }> }) {
  const { slug } = await params;
  if (LEGACY_CATEGORY[slug]) permanentRedirect(`/category/${LEGACY_CATEGORY[slug]}`);
  if (slug !== slug.toLowerCase()) permanentRedirect(`/category/${slug.toLowerCase()}`);
  const c = getCategory(slug);
  if (!c) notFound();
  const { sort = "", brand = "", page = "1" } = await searchParams;
  const all = await listProducts({ category: c.slug });
  const brands = [...new Set(all.map((p) => p.brand))].sort();
  const b = brands.includes(brand) ? brand : "";
  const items = await listProducts({ category: c.slug, sort, brand: b || undefined });
  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">{c.name}</h1>
      <p className="mb-6 mt-1 text-sm text-neutral-500">{all.length} products · {c.blurb}</p>
      <Listing basePath={`/category/${c.slug}`} params={{ sort, brand: b, page }} brands={brands} items={items} />
      {c.guide && (
        <section className="mt-14 max-w-3xl space-y-3 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-extrabold tracking-tight">{c.name}: what to look for</h2>
          {c.guide.map((t) => <p key={t} className="text-neutral-600">{t}</p>)}
        </section>
      )}
    </div>
  );
}
