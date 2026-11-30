"use client";
import { useEffect, useRef, useState } from "react";

/**
 * "Save all changes" for the products table. The price, stock, On request and Live fields in each row carry
 * data-pid / data-field attributes; this bar watches them, highlights edited rows, and posts every changed row at once.
 * The per-row Save buttons keep working as before.
 */
export default function SaveAllBar({ action }: { action: (fd: FormData) => void }) {
  const [edited, setEdited] = useState<number[]>([]);
  const form = useRef<HTMLFormElement>(null);
  const payload = useRef<HTMLInputElement>(null);
  const submitting = useRef(false); // true while saving or discarding, so the browser does not warn about unsaved edits

  useEffect(() => {
    const read = () => {
      const ids = new Set<number>();
      document.querySelectorAll<HTMLInputElement>("input[data-pid]").forEach((el) => {
        const changed = el.type === "checkbox" ? el.checked !== el.defaultChecked : el.value !== el.defaultValue;
        const row = el.closest("tr");
        if (changed) ids.add(Number(el.dataset.pid));
        if (row) {
          const any = [...row.querySelectorAll<HTMLInputElement>("input[data-pid]")].some((i) => (i.type === "checkbox" ? i.checked !== i.defaultChecked : i.value !== i.defaultValue));
          row.classList.toggle("bg-amber-50", any);
        }
      });
      setEdited([...ids]);
    };
    document.addEventListener("input", read);
    document.addEventListener("change", read);
    const warn = (e: BeforeUnloadEvent) => { if (document.querySelector("tr.bg-amber-50") && !submitting.current) e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => { document.removeEventListener("input", read); document.removeEventListener("change", read); window.removeEventListener("beforeunload", warn); };
  }, []);
  function submit() {
    const rows: { id: number; price: number; mrp: number; stock: number; priceOnRequest: boolean; active: boolean }[] = [];
    for (const id of edited) {
      const get = (f: string) => document.querySelector<HTMLInputElement>(`input[data-pid="${id}"][data-field="${f}"]`);
      rows.push({ id, price: Number(get("price")?.value) || 0, mrp: Number(get("mrp")?.value) || 0, stock: Number(get("stock")?.value) || 0, priceOnRequest: !!get("priceOnRequest")?.checked, active: !!get("active")?.checked });
    }
    if (!rows.length || !payload.current) return;
    payload.current.value = JSON.stringify(rows);
    submitting.current = true;
    form.current?.requestSubmit();
  }

  if (!edited.length) return null;
  return (
    <form ref={form} action={action} className="sticky bottom-3 z-20 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-white px-4 py-3 shadow-lg">
      <input ref={payload} type="hidden" name="changes" />
      <p className="text-sm"><b>{edited.length}</b> product{edited.length === 1 ? "" : "s"} edited on this page, not saved yet.</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => { submitting.current = true; location.assign(location.href); }} className="rounded-lg border px-3 py-1.5 text-sm">Discard</button>
        <button type="button" onClick={submit} className="rounded-lg bg-indigo-700 px-4 py-1.5 text-sm font-semibold text-white">Save all changes</button>
      </div>
    </form>
  );
}
