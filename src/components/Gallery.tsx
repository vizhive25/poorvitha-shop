"use client";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/shop";
import { ProductImage } from "./ProductCard";
import { thumb } from "@/lib/shop";

export default function Gallery({ p }: { p: Product }) {
  const imgs = p.images ?? [];
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const startX = useRef<number | null>(null);
  const moved = useRef(false);
  const many = imgs.length > 1;
  const go = (d: number) => setI((x) => (x + d + imgs.length) % imgs.length);

  // Zoom view: Escape closes, arrow keys move, the page behind does not scroll.
  useEffect(() => {
    if (!zoom) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(false); else if (many && e.key === "ArrowLeft") go(-1); else if (many && e.key === "ArrowRight") go(1); };
    document.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = prev; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, many, imgs.length]);

  const onStart = (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; moved.current = false; };
  const onEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    startX.current = null;
    if (many && Math.abs(dx) > 40) { moved.current = true; go(dx < 0 ? 1 : -1); }
  };

  return (
    // w-full + min-w-0 keep the gallery (and its sideways-scrolling thumbnail strip) inside the screen on small phones.
    <div className="w-full min-w-0 max-w-md">
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100" onTouchStart={onStart} onTouchEnd={onEnd}>
        <button type="button" onClick={() => { if (!moved.current && imgs[i]) setZoom(true); moved.current = false; }} aria-label="Enlarge picture" disabled={!imgs[i]} className="block w-full cursor-zoom-in">
          <ProductImage p={p} src={imgs[i]} priority className="rounded-none bg-transparent mix-blend-multiply" />
        </button>
        {many && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous picture" className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white/90 shadow hover:bg-white md:block">‹</button>
            <button type="button" onClick={() => go(1)} aria-label="Next picture" className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white/90 shadow hover:bg-white md:block">›</button>
            <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-neutral-900/70 px-2 py-0.5 text-xs font-medium text-white" aria-live="polite">{i + 1} / {imgs.length}</span>
          </>
        )}
      </div>
      {many && (
        <div className="no-scrollbar mt-3 flex max-w-full gap-2 overflow-x-auto">
          {imgs.map((src, n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <button key={src} type="button" onClick={() => setI(n)} aria-label={`Show image ${n + 1}`} aria-pressed={n === i}
              className={`h-16 w-16 shrink-0 rounded-xl border bg-neutral-100 p-1 ${n === i ? "border-neutral-900" : "border-transparent"}`}>
              <img src={thumb(src)} alt="" width={64} height={64} loading="lazy" decoding="async" onError={(e) => { if (e.currentTarget.src.includes("/_t/")) e.currentTarget.src = src; }} className="h-full w-full object-contain mix-blend-multiply" />
            </button>
          ))}
        </div>
      )}
      {zoom && imgs[i] && (
        <div role="dialog" aria-modal="true" aria-label={`${p.name}, picture ${i + 1} of ${imgs.length}`} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3" onClick={() => setZoom(false)} onTouchStart={onStart} onTouchEnd={onEnd}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgs[i]} alt={p.name} className="max-h-full max-w-full rounded-xl bg-white object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" autoFocus onClick={() => setZoom(false)} aria-label="Close" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow">×</button>
          {many && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous picture" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow">‹</button>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next picture" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow">›</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
