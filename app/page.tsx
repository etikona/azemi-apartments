import { Suspense } from "react";
import Image from "next/image";
import Hero from "@/components/Hero";
import Properties from "@/components/Properties";
import Contact from "@/components/Contact";
import { site } from "@/data/site-config";
import { images } from "@/data/images";
const values = [["Oferta të verifikuara", "Prona të prezantuara me kujdes për ta bërë kërkimin më të lehtë."], ["Çmime konkurruese", "Mundësi qiraje me çmime që marrin parasysh nevojat tuaja."], ["Shërbim i besueshëm", "Komunikim i shpejtë dhe ndihmë e drejtpërdrejtë."]];
const why = ["Oferta të verifikuara", "Çmime konkurruese qiraje", "Komunikim i shpejtë", "Njohje e Gjilanit", "Ndihmë personale"];
const steps = [["01", "Eksploroni", "Shfletoni banesat dhe lokalet e disponueshme."], ["02", "Na kontaktoni", "Shkruani në WhatsApp ose telefononi Azemi Apartments."], ["03", "Gjeni vendin tuaj", "Diskutoni detajet dhe caktoni hapat e ardhshëm."]];
const d = (n: number) => ({ "--d": `${n * 0.12}s` } as React.CSSProperties);
export default function Home() {
  return (<main>
    <Hero />
    <Suspense><Properties /></Suspense>

    <section id="about" className="bg-white px-5 py-28"><div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[1fr_1.1fr]">
      <div data-mask className="relative aspect-[4/5] overflow-hidden">
        <Image src={images.about} alt="Objekt banimi me ballkone në Gjilan" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
        <div className="glass-light absolute bottom-5 left-5 px-5 py-3 text-xs uppercase tracking-wide2 text-ivory">Gjilan · Kosovë</div>
      </div>
      <div><p data-reveal className="eyebrow">Rreth Azemi Apartments</p>
        <h2 data-reveal style={d(1)} className="mt-3 font-serif text-5xl leading-[1.05] md:text-6xl">Kërkimi i pronës, më i thjeshtë në Gjilan.</h2>
        <p data-reveal style={d(2)} className="mt-6 max-w-xl text-ink/70">Te Azemi Apartments ndihmojmë njerëzit të gjejnë banesa dhe lokale në lokacione të kërkuara në Gjilan. Fokusi ynë është i thjeshtë: oferta të verifikuara, çmime konkurruese dhe shërbim i shpejtë e korrekt.</p>
        <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">{values.map(([t, x], i) => <li key={t} data-reveal style={d(i + 3)} className="py-5"><h3 className="font-serif text-2xl">{t}</h3><p className="text-sm text-stone">{x}</p></li>)}</ul></div>
    </div></section>

    <section className="relative overflow-hidden bg-ink px-5 py-28 text-ivory">
      <Image src={images.why} alt="" fill sizes="100vw" className="object-cover opacity-25" aria-hidden />
      <div className="relative mx-auto max-w-7xl"><p data-reveal className="eyebrow">Pse ne</p>
        <h2 data-reveal style={d(1)} className="mt-3 max-w-3xl font-serif text-5xl md:text-7xl">Prona juaj e radhës. Një kërkim më i thjeshtë.</h2>
        <ol className="mt-14 grid gap-px bg-white/15 md:grid-cols-5">{why.map((w, i) => <li key={w} data-reveal style={d(i)} className="glass border-0 p-6"><span className="font-serif text-4xl text-gold">0{i + 1}</span><p className="mt-6 font-serif text-2xl leading-tight">{w}</p></li>)}</ol></div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-28"><p data-reveal className="eyebrow">Si funksionon</p>
      <ol className="mt-10 grid gap-10 md:grid-cols-3">{steps.map(([n, t, x], i) => <li key={n} data-reveal style={d(i)} className="group border-t border-gold pt-6"><span className="font-serif text-7xl text-gold transition-transform duration-700 group-hover:translate-x-2">{n}</span><h3 className="mt-2 font-serif text-3xl">{t}</h3><p className="text-stone">{x}</p></li>)}</ol></section>

    <section className="relative flex min-h-[70svh] items-end overflow-hidden px-5 py-16">
      <Image src={images.location} alt="Pamje ajrore e rrugës kryesore në Gjilan" fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-ink/35" />
      <div data-reveal className="glass relative mx-auto w-full max-w-7xl p-8 text-ivory md:flex md:items-end md:justify-between md:p-12">
        <div><p className="eyebrow">Lokacioni</p><h2 className="mt-3 font-serif text-5xl md:text-6xl">Gjeni vendin tuaj në Gjilan.</h2><p className="mt-3 text-ivory/70">{site.address}</p></div>
        <a href="https://www.google.com/maps/search/?api=1&query=Gjilan%2C+Kosovo" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block bg-gold px-7 py-3.5 text-xs uppercase tracking-wide2 text-ink transition-transform hover:-translate-y-0.5">Hap në hartë</a></div>
    </section>

    {/* Testimonials intentionally omitted: no real reviews supplied. */}
    <Contact />
    <footer className="bg-ink px-5 py-10 text-sm text-ivory/60"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4">
      <p>© {new Date().getFullYear()} {site.name}. Banesa dhe lokale me qera në Gjilan.</p><a href="#home" className="transition-colors hover:text-gold">Kthehu lart ↑</a></div></footer>
  </main>);
}
