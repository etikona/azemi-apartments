"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
const links = [["#home", "Kryefaqja"], ["#properties", "Prona"], ["#about", "Rreth nesh"], ["#contact", "Kontakt"]];
export default function Navbar() {
  const [solid, setSolid] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (<header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${solid || open ? "bg-ink/85 backdrop-blur-md" : "bg-transparent"}`}>
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 text-ivory" aria-label="Kryesore">
      <a href="#home" className="rounded bg-ivory/95 px-2 py-1"><Image src="/images/logo.png" alt="Azemi Apartments" width={56} height={56} priority /></a>
      <ul className="hidden gap-9 text-sm tracking-wide md:flex">{links.map(([h, l]) => <li key={h}><a href={h} className="transition-colors hover:text-gold">{l}</a></li>)}</ul>
      <a href="#properties" className="hidden border border-gold px-5 py-2.5 text-xs uppercase tracking-wide2 text-gold transition-colors hover:bg-gold hover:text-ink md:block">Gjej një pronë</a>
      <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    {open && <ul className="space-y-4 px-5 pb-6 text-ivory md:hidden">{links.map(([h, l]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="font-serif text-2xl">{l}</a></li>)}</ul>}
  </header>);
}
