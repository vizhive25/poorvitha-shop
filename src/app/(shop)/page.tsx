import Link from "next/link";
import { categories, slim, thumb } from "@/lib/shop";
import { listProducts } from "@/lib/catalog";
import HeroCarousel, { PosterStrip, Slide } from "@/components/HeroCarousel";
import ProductRow from "@/components/ProductRow";
import Reveal from "@/components/Reveal";
import { site } from "@/config/site";
import { InstagramIcon, MapPinIcon, WhatsAppIcon } from "@/components/Icons";

const slideDefs = [
  // Single-product banners from the itel India product pages (badge = what the phone is best known for).
  { slug: "itel-care", badge: "Senior citizen phone", title: "itel Care: one button that brings help", sub: "A dedicated red SOS key alerts 5 contacts, with a magnified display, large lit-up keys, loud box speaker and King Voice that reads out calls and menus.", href: "/product/itel-care", cta: "See itel Care", from: "#2a0a0a", to: "#9a1c1c" },
  { slug: "itel-aqua", badge: "Waterproof phone", title: "itel Aqua: built for the splash, built for the storm", sub: "IP67 water protection on a feature phone, with AI noise cancellation, Type-C charging, a 1200mAh battery and a bright 2.4-inch display.", href: "/product/itel-aqua", cta: "See itel Aqua", from: "#03162b", to: "#0b5c8f" },
  { slug: "itel-tough", badge: "Rugged phone", title: "itel Tough: anti-fall 2m protection", sub: "IP54 water and dust resistance, a free shockproof silicone case, a 2,000mAh battery with Type-C charging and a super soundbox for loud calls.", href: "/product/itel-tough", cta: "See itel Tough", from: "#1c1a0a", to: "#6b5a14" },
  { slug: "itel-a100", title: "Military-grade durability, everyday price", sub: "Shop the latest itel smartphones with big batteries and 90Hz displays.", href: "/category/smartphones", cta: "Shop phones", from: "#0a0a0a", to: "#3f3f46" },
  { slug: "itel-unicorn-max", title: "Smartwatches that keep up", sub: "AMOLED screens, Bluetooth calling and fitness tracking from ₹1,299.", href: "/category/smartwatches", cta: "Explore watches", from: "#0a0a0a", to: "#334155" },
  { slug: "itel-buds-ace-anc", title: "Hear more. Hear clearer.", sub: "ANC earbuds and long-life neckbands from itel and Noise.", href: "/category/wireless-audio", cta: "Shop audio", from: "#0a0a0a", to: "#57534e" },
  { slug: "oraimo-ocd-175cc-100w", title: "Charge faster, tangle-free", sub: "100W cables, 20W chargers and power banks for every device.", href: "/category/chargers-cables", cta: "Shop chargers", from: "#0a0a0a", to: "#3f3f46" },
];

// Ringme launch posters, shown together as the first banner (files in public/banners). The S180 Pro and S170 Pro are not in the catalogue yet, so they open the Ringme range.
const posterStrip: PosterStrip = {
  strip: true, title: "New launches from Ringme",
  items: [
    { alt: "Ringme Bold S26 Ultra, 4GB/64GB and 6GB/64GB variants, 6.79-inch display, 5000 mAh battery", href: "/product/ringme-17-pro", base: "/banners/ringme-bold-s26-ultra", w: 1199, h: 1312 },
    { alt: "Ringme Bold 16 Pro, 6GB RAM and 64GB storage, 6.61-inch display", href: "/product/ringme-bold-s16-android-3-64", base: "/banners/ringme-bold-16-pro", w: 1122, h: 1402 },
    { alt: "Ringme Bold S180 Pro, 4GB/64GB and 6GB/64GB variants", href: "/shop?brand=Ringme", base: "/banners/ringme-bold-s180-pro", w: 1086, h: 1448 },
    { alt: "Ringme Bold S170 Pro, 4GB/64GB and 6GB/64GB variants", href: "/shop?brand=Ringme", base: "/banners/ringme-bold-s170-pro", w: 1199, h: 1312 },
  ],
};

// Announcement of a phone that is not on sale yet (poster in public/banners). Remove or turn into a product banner at launch.
const comingSoon: Slide = {
  title: "itel A300+", badge: "Coming soon", poster: true, image: "/banners/itel-a300-plus.webp", href: "/category/smartphones?brand=itel", cta: "See itel phones",
  sub: "Flex your vibe: a 2.01-inch interactive rear screen, 7000 mAh big battery and IP65 anti-drop durability.", from: "#1a0508", to: "#6b1d33",
};

// Brands with a logo file in public/brands (others show their first letter).
const brandLogos = new Set(["itel", "ringme", "snexian", "noise", "oraimo", "tecno"]);

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = (await listProducts()).map(slim);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const contentSlides: Slide[] = slideDefs.flatMap((d) => {
    const p = bySlug.get(d.slug);
    return p?.images?.[0] ? [{ ...d, image: p.images[0] }] : [];
  });
  const slides = [comingSoon, posterStrip, ...contentSlides];
  const withImg = products.filter((p) => p.images?.length);
  const marquee = withImg.filter((_, i) => i % 2 === 0).slice(0, 24);
  const byCat = (slug: string, n = 12) => products.filter((p) => p.category === slug).slice(0, n);
  const pinned: Record<string, string> = { smartphones: "itel-city-300", "feature-phones": "itel-aqua" }; // category tile pictures chosen by hand
  // Latest smartphones: these two lead the row, then the rest of the range.
  const lead = ["itel-city-300", "itel-power-80-8-128"].map((x) => bySlug.get(x)).filter((p): p is NonNullable<typeof p> => !!p && p.category === "smartphones");
  const firstSmartphones = [...lead, ...byCat("smartphones", 14).filter((p) => !lead.some((l) => l.slug === p.slug))].slice(0, 12);
  const catImg = (slug: string) => (pinned[slug] && bySlug.get(pinned[slug])?.images?.[0]) || products.find((p) => p.category === slug && p.images?.length)?.images?.[0];

  const brands = [...products.reduce((m, p) => m.set(p.brand, (m.get(p.brand) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1]).slice(0, 14);
  const count = (slugs: string[]) => products.filter((p) => slugs.includes(p.category)).length;
  const sub = (slugs: string[], tag: string) => `${count(slugs)} products · ${tag}`;
  const ask = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Poorvitha Mobiles, I'm looking for: ")}`;

  return (
    <div className="space-y-16">
      <h1 className="sr-only">{site.name} – mobiles, accessories, smartwatches and audio, delivered across India</h1>
      {slides.length > 0 && <HeroCarousel slides={slides} />}

      <Reveal>
        <div className="grid grid-cols-2 divide-x divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 text-center text-sm font-medium md:grid-cols-4 md:divide-y-0">
          {[["Free delivery", `On orders above ₹${site.freeShippingAbove}`], ["Cash on Delivery", `Pay on arrival, orders up to ₹${site.codMax.toLocaleString("en-IN")}`], ["Brand warranty", "Genuine products"], ["Easy replacement", "7 days for defects"]].map(([t, d]) => (
            <div key={t} className="p-4"><p className="font-semibold">{t}</p><p className="mt-0.5 text-xs font-normal text-neutral-500">{d}</p></div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mb-5"><h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Shop by category</h2><p className="mt-0.5 text-sm text-neutral-500">Everything for your phone, wrist, ears and home</p></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="group overflow-hidden rounded-2xl bg-neutral-100 p-4 text-center transition hover:bg-neutral-200">
              <div className="flex h-24 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {catImg(c.slug) && <img src={thumb(catImg(c.slug)!)} alt="" width={96} height={96} loading="lazy" decoding="async" className="max-h-24 object-contain mix-blend-multiply transition group-hover:scale-110" />}
              </div>
              <p className="mt-2 text-sm font-semibold">{c.name}</p>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mb-5 flex items-end justify-between"><div><h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Popular brands</h2><p className="mt-0.5 text-sm text-neutral-500">Genuine products with manufacturer warranty</p></div><Link href="/shop" className="rounded-full border border-neutral-900 px-4 py-1.5 text-sm font-semibold hover:bg-neutral-900 hover:text-white">See all</Link></div>
        <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-1">
          {brands.map(([b]) => (
            <Link key={b} href={`/shop?brand=${encodeURIComponent(b)}`} aria-label={b} className="group flex w-28 shrink-0 flex-col items-center gap-2 text-center">
              {brandLogos.has(b.toLowerCase())
                // eslint-disable-next-line @next/next/no-img-element
                ? <span className="flex h-16 w-28 items-center justify-center rounded-2xl border border-neutral-200 bg-white px-3 transition group-hover:border-neutral-900 group-hover:shadow"><img src={`/brands/${b.toLowerCase()}.webp`} alt={b} loading="lazy" decoding="async" className="max-h-10 w-auto max-w-full object-contain" /></span>
                : <><span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-xl font-extrabold transition group-hover:bg-neutral-900 group-hover:text-white">{b.charAt(0).toUpperCase()}</span><span className="text-xs font-medium uppercase tracking-wide">{b}</span></>}
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal><ProductRow title="Latest smartphones" subtitle={sub(["smartphones"], "big batteries, honest prices")} href="/category/smartphones" items={firstSmartphones} /></Reveal>

      <Reveal>
        <div className="overflow-hidden rounded-3xl bg-neutral-950 py-6">
          <p className="mb-4 px-6 text-sm font-semibold uppercase tracking-widest text-neutral-400">Browse the range</p>
          <div className="flex w-max gap-6 marquee">
            {[...marquee, ...marquee].map((p, n) => (
              <Link key={p.slug + n} href={`/product/${p.slug}`} {...(n >= marquee.length ? { "aria-hidden": true, tabIndex: -1 } : {})} className="flex h-40 w-40 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-3 transition hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(p.images![0])} alt={p.name} width={160} height={160} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal><ProductRow title="Feature phones" subtitle={sub(["feature-phones"], "big batteries, loud speakers")} href="/category/feature-phones" items={byCat("feature-phones")} /></Reveal>
      <Reveal><ProductRow title="Smartwatches" subtitle={sub(["smartwatches"], "AMOLED, calling, fitness")} href="/category/smartwatches" items={byCat("smartwatches")} /></Reveal>
      <Reveal><ProductRow title="Audio & earphones" subtitle={sub(["wireless-audio", "wired-earphones"], "earbuds, neckbands, wired")} href="/category/wireless-audio" items={byCat("wireless-audio")} /></Reveal>
      <Reveal><ProductRow title="Home & kitchen" subtitle={sub(["home-kitchen"], "everyday appliances")} href="/category/home-kitchen" items={byCat("home-kitchen")} /></Reveal>
      <Reveal><ProductRow title="Solar lights" subtitle={sub(["solar-lights"], "no electricity bill")} href="/category/solar-lights" items={byCat("solar-lights")} /></Reveal>
      <Reveal><ProductRow title="Smart gadgets & home" subtitle={sub(["smart-gadgets"], "make your home smarter")} href="/category/smart-gadgets" items={byCat("smart-gadgets")} /></Reveal>
      <Reveal><ProductRow title="Chargers, cables & power" subtitle={sub(["chargers-cables", "speakers-powerbanks"], "fast charging essentials")} href="/category/chargers-cables" items={[...byCat("chargers-cables", 8), ...byCat("speakers-powerbanks", 4)]} /></Reveal>

      <Reveal>
        <section className="rounded-3xl bg-neutral-950 p-8 text-center text-white md:p-14">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Can&apos;t find it? We&apos;ll get it.</h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-300">Looking for a phone, accessory or gadget that isn&apos;t listed? Tell us what you need and we&apos;ll try to source it for you.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href={ask} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 hover:bg-neutral-200"><WhatsAppIcon />Ask on WhatsApp</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">Call {site.phone}</a>
          </div>
          <p className="mt-4 text-sm text-neutral-400">{site.hours} · {site.address}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-neutral-300"><InstagramIcon />Follow us on Instagram · {site.instagramFollowers} followers</a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-neutral-300"><MapPinIcon />Find our shop on Google Maps</a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
