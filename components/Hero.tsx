"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { images } from "@/data/images";
const inp = "mt-1 w-full border-b border-white/30 bg-transparent py-2 text-sm normal-case tracking-normal text-ivory outline-none focus:border-gold";
const lab = "text-xs uppercase tracking-wide2 text-ivory/60";
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to("[data-bg]", { yPercent: 14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.from("[data-bg]", { scale: 1.12, duration: 2.4, ease: "power3.out" });
      gsap.from("[data-in]", { y: 36, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12 });
      gsap.from("[data-panel]", { y: 50, opacity: 0, duration: 1, delay: 0.6, ease: "power3.out" });
    }, root);
    return () => ctx.revert();
  }, []);
  return (<section id="home" ref={root} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink px-5 pb-8 pt-32 text-ivory">
    {/* TODO: replace gradient with a real photo (next/image) + dark overlay */}
    {images.hero && <div data-bg className="absolute inset-0 -top-[8%] h-[116%]"><Image src={images.hero} alt="Pamje ajrore e objektit Azemi Apartments në Gjilan" fill priority sizes="100vw" className="object-cover" /></div>}
    <div aria-hidden className={`absolute inset-0 ${images.hero ? "bg-gradient-to-t from-ink via-ink/55 to-ink/30" : "bg-[radial-gradient(ellipse_at_70%_30%,#3a3224_0%,#171A18_65%)]"}`} />
    <div className="relative mx-auto w-full max-w-7xl">
      <p data-in className="eyebrow mb-6">Pasuri të patundshme · Gjilan, Kosovë</p>
      <h1 data-in className="max-w-4xl font-serif text-5xl leading-[1.02] md:text-8xl">Gjeni një vend<br /><em className="text-gold">që ndihet si shtëpi.</em></h1>
      <p data-in className="mt-6 max-w-xl text-ivory/75">Zbuloni banesa dhe lokale të përzgjedhura me kujdes, në disa nga lokacionet më të mira në Gjilan.</p>
      <div data-in className="mt-8 flex flex-wrap gap-4">
        <a href="#properties" className="bg-gold px-7 py-3.5 text-xs uppercase tracking-wide2 text-ink">Shiko pronat</a>
        <a href="#contact" className="border border-ivory/40 px-7 py-3.5 text-xs uppercase tracking-wide2">Na kontaktoni</a>
      </div>
      <form data-panel action="/#properties" method="get" className="glass mt-14 shadow-2xl grid gap-5 p-6 md:grid-cols-6 md:items-end">
        <label className={lab}>Lloji<select name="type" className={inp}><option className="text-ink" value="">Të gjitha</option><option className="text-ink" value="Apartment">Banesë</option><option className="text-ink" value="Commercial">Lokal</option></select></label>
        <label className={lab}>Çmimi min (€)<input name="minPrice" type="number" min="0" className={inp} /></label>
        <label className={lab}>Çmimi max (€)<input name="maxPrice" type="number" min="0" className={inp} /></label>
        <label className={lab}>Sipërfaqja min (m²)<input name="minArea" type="number" min="0" className={inp} /></label>
        <label className={lab}>Sipërfaqja max (m²)<input name="maxArea" type="number" min="0" className={inp} /></label>
        <button className="bg-gold py-3 text-xs uppercase tracking-wide2 text-ink">Kërko</button>
      </form>
    </div>
  </section>);
}
