"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// `poster`: the picture is a finished poster (shown whole, rounded, no float). `badge`: small pill above the title, e.g. "Coming soon".
export type Slide = { title: string; sub: string; href: string; cta: string; image: string; from: string; to: string; badge?: string; poster?: boolean };

/**
 * A row of ready-made posters (text and phones are part of each picture). Files are public/banners/<base>-640.webp, -1000.webp and a tiny -bg.webp
 * that is blurred behind its poster. On wide screens all posters sit side by side and fill the banner; on phones they swipe sideways, one at a time.
 */
export type PosterItem = { alt: string; href: string; base: string; w: number; h: number };
export type PosterStrip = { strip: true; title: string; items: PosterItem[] };

export default function HeroCarousel({ slides }: { slides: (Slide | PosterStrip)[] }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);    // pointer, touch or keyboard focus is on the banner
  const [stopped, setStopped] = useState(false); // the visitor pressed pause, or prefers reduced motion

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
  }, []);
  useEffect(() => {
    if (hover || stopped) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [hover, stopped, slides.length]);

  return (
    <section className="relative overflow-hidden rounded-3xl" aria-roledescription="carousel" aria-label="Featured offers"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)} onBlur={() => setHover(false)}
      onTouchStart={() => setHover(true)} onTouchEnd={() => setTimeout(() => setHover(false), 8000)}>
      <div className="flex transition-transform duration-700 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${i * 100}%)` }} aria-live={stopped || hover ? "polite" : "off"}>
        {slides.map((s, n) => "strip" in s ? (
          <div key={s.title} className="relative min-h-[360px] min-w-full bg-neutral-950 md:min-h-[440px]" role="group" aria-label={s.title} aria-hidden={n !== i}>
            {/* Every poster is shown whole at the same height: on wide screens each takes a share of the width proportional to its shape,
                so all four come out equally tall; on phones they swipe sideways at a fixed height. */}
            <div className="no-scrollbar absolute inset-2 flex snap-x snap-mandatory items-center gap-2 overflow-x-auto overscroll-x-contain md:justify-center md:overflow-visible">
              {s.items.map((p, k) => (
                <Link key={p.base} href={p.href} tabIndex={n === i ? 0 : -1} aria-label={p.alt}
                  style={{ aspectRatio: `${p.w} / ${p.h}`, ["--r" as string]: p.w / p.h }}
                  className="relative block h-[336px] shrink-0 snap-center overflow-hidden rounded-2xl bg-neutral-900 md:h-auto md:min-w-0 md:flex-[var(--r)_1_0%]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${p.base}-1000.webp`} srcSet={`${p.base}-640.webp 640w, ${p.base}-1000.webp 1000w`} sizes="(min-width: 768px) 25vw, 380px" alt={p.alt} width={p.w} height={p.h}
                    loading={n <= 1 && k === 0 ? "eager" : "lazy"} fetchPriority={n === 0 && k === 0 ? "high" : undefined} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div key={s.title} className="grid min-w-full items-center gap-4 px-6 py-6 text-white md:grid-cols-2 md:px-14 md:py-14" style={{ background: `linear-gradient(120deg, ${s.from}, ${s.to})` }} aria-hidden={n !== i}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Poorvitha Mobiles</p>
              {s.badge && <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-neutral-900">{s.badge}</span>}
              <h2 className="mt-2 text-3xl font-extrabold leading-tight md:text-5xl">{s.title}</h2>
              <p className="mt-3 max-w-md text-white/85">{s.sub}</p>
              <Link href={s.href} tabIndex={n === i ? 0 : -1} className="mt-6 inline-block rounded-full bg-white px-7 py-3 font-semibold text-slate-900 shadow-lg transition hover:scale-105">{s.cta} →</Link>
            </div>
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {s.poster
                ? <img src={s.image} alt={s.title} width={512} height={640} decoding="async" loading={n === 0 ? "eager" : "lazy"} fetchPriority={n === 0 ? "high" : undefined} className="h-56 w-auto rounded-2xl object-contain shadow-2xl md:h-[22rem]" />
                : <img src={s.image} alt="" width={320} height={320} decoding="async" loading={n === 0 ? "eager" : "lazy"} fetchPriority={n === 0 ? "high" : undefined} className="floaty h-44 w-auto object-contain drop-shadow-2xl md:h-80" />}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center">
        {slides.map((s, n) => (
          <button key={s.title} onClick={() => setI(n)} aria-label={`Go to slide ${n + 1}`} aria-current={n === i} className="flex h-11 w-6 items-center justify-center">
            <span className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-white" : "w-2 bg-white/50"}`} />
          </button>
        ))}
      </div>
      <button onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Play slideshow" : "Pause slideshow"} className="absolute bottom-2 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-sm text-white backdrop-blur hover:bg-white/40">
        {stopped ? "▶" : "❚❚"}
      </button>
      <button aria-label="Previous slide" onClick={() => setI((i - 1 + slides.length) % slides.length)} className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/40 md:block">‹</button>
      <button aria-label="Next slide" onClick={() => setI((i + 1) % slides.length)} className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/40 md:block">›</button>
    </section>
  );
}
