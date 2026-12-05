"use client";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, BedDouble, Bath, Ruler } from "lucide-react";
import { properties } from "@/data/properties";
import { waLink, propertyMsg } from "@/lib/whatsapp";
const num = (v: string | null) => (v && !isNaN(+v) ? +v : null);
export default function Properties() {
  const sp = useSearchParams(); const router = useRouter();
  const f = { type: sp.get("type") ?? "", minPrice: num(sp.get("minPrice")), maxPrice: num(sp.get("maxPrice")), minArea: num(sp.get("minArea")), maxArea: num(sp.get("maxArea")) };
  const active = Object.values(f).some((v) => v !== "" && v !== null);
  // Unknown (null) price/area is excluded only when a bound on that field is set.
  const ok = (v: number | null, lo: number | null, hi: number | null) => (lo === null && hi === null) || (v !== null && (lo === null || v >= lo) && (hi === null || v <= hi));
  const list = properties.filter((p) => (!f.type || p.type === f.type) && ok(p.price, f.minPrice, f.maxPrice) && ok(p.area, f.minArea, f.maxArea));
  const set = (k: string, v: string) => { const q = new URLSearchParams(sp.toString()); if (v) q.set(k, v); else q.delete(k); router.replace(`/?${q}#properties`, { scroll: false }); };
  const fi = "border-b border-ink/25 bg-transparent py-1.5 text-sm outline-none focus:border-gold";
  return (<section id="properties" className="mx-auto max-w-7xl px-5 py-24">
    <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-end">
      <div><p className="eyebrow">Koleksioni ynë</p><h2 className="mt-3 font-serif text-5xl md:text-6xl">Gjeni vendin tuaj të radhës.</h2></div>
      <p className="max-w-md text-stone">Banesa dhe lokale me qera në Gjilan.</p>
    </div>
    <div className="mt-10 flex flex-wrap items-end gap-6 border-y border-ink/15 py-5">
      <select aria-label="Lloji" value={f.type} onChange={(e) => set("type", e.target.value)} className={fi}><option value="">Të gjitha</option><option value="Apartment">Banesë</option><option value="Commercial">Lokal</option></select>
      {([["minPrice", "Çmimi min €"], ["maxPrice", "Çmimi max €"], ["minArea", "m² min"], ["maxArea", "m² max"]] as const).map(([k, l]) =>
        <input key={k} aria-label={l} placeholder={l} type="number" min="0" defaultValue={sp.get(k) ?? ""} onBlur={(e) => set(k, e.target.value)} className={`${fi} w-28`} />)}
      <span className="ml-auto text-sm text-stone" aria-live="polite">{list.length} prona</span>
      {active && <button onClick={() => router.replace("/#properties", { scroll: false })} className="text-xs uppercase tracking-wide2 text-gold">Pastro filtrat</button>}
    </div>
    {list.length === 0 ? <p className="py-20 text-center font-serif text-3xl text-stone">Asnjë pronë nuk përputhet me filtrat.</p> :
    <ul className="mt-12 grid gap-8 md:grid-cols-12">{list.map((p, i) => (
      <li key={p.id} style={{ "--i": i } as React.CSSProperties} className={`card-in group ${i % 3 === 2 ? "md:col-span-12" : i % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}`}>
        <div className={`relative overflow-hidden bg-gradient-to-br from-ink to-[#3a3224] ${i % 3 === 0 ? "aspect-[4/3]" : i % 3 === 2 ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/5] md:aspect-[5/4]"}`}>
          {p.image && <Image src={p.image} alt={`${p.name}, Gjilan`} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <span className="absolute left-4 top-4 glass px-3 py-1 text-[10px] uppercase tracking-wide2 text-ivory">{p.type === "Apartment" ? "Banesë" : "Lokal"}</span>
          <span className="absolute right-4 top-4 glass px-3 py-1 text-[10px] uppercase tracking-wide2 text-gold">{p.status === "Available" ? "E lirë" : "E zënë"}</span>
          {p.placeholder && !p.image && <span className="absolute inset-x-0 bottom-4 text-center text-xs uppercase tracking-wide2 text-ivory/70">Shembull · jo listim real</span>}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div><h3 className="font-serif text-3xl">{p.name}</h3><p className="text-sm text-stone">{p.location}</p></div>
          <p className="text-right font-serif text-2xl">{p.price ? `${p.price} €/muaj` : "Çmimi me kërkesë"}</p>
        </div>
        <p className="mt-2 text-sm text-ink/70">{p.description}</p>
        <div className="mt-3 flex gap-5 text-sm text-stone">
          {p.area && <span className="flex items-center gap-1"><Ruler size={14} />{p.area} m²</span>}
          {p.bedrooms !== null && <span className="flex items-center gap-1"><BedDouble size={14} />{p.bedrooms}</span>}
          {p.bathrooms !== null && <span className="flex items-center gap-1"><Bath size={14} />{p.bathrooms}</span>}
        </div>
        <a href={waLink(propertyMsg(p.name))} className="mt-4 inline-flex items-center gap-2 border-b border-gold pb-1 text-xs uppercase tracking-wide2 transition-all group-hover:gap-4">Pyet në WhatsApp <ArrowUpRight size={14} /></a>
      </li>))}</ul>}
  </section>);
}
