"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { site } from "@/data/site-config";
import { waLink } from "@/lib/whatsapp";
const schema = z.object({
  name: z.string().min(2, "Shkruani emrin"), phone: z.string().min(6, "Numër i pavlefshëm"),
  email: z.string().email("Email i pavlefshëm").or(z.literal("")), type: z.string(), budget: z.string().optional(),
  message: z.string().min(5, "Shkruani mesazhin"), website: z.string().max(0), // honeypot
});
type V = z.infer<typeof schema>;
export default function Contact() {
  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm<V>({ resolver: zodResolver(schema), defaultValues: { type: "Banesë", email: "", website: "" } });
  const [state, setState] = useState<"" | "ok" | "err" | "noendpoint">("");
  const onSubmit = async (v: V) => {
    if (!site.formEndpoint) return setState("noendpoint");
    try { const r = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) }); setState(r.ok ? "ok" : "err"); } catch { setState("err"); }
  };
  const viaWa = () => { const v = getValues(); window.open(waLink(`Përshëndetje, jam ${v.name || ""}. Kërkoj: ${v.type}${v.budget ? `, buxheti ${v.budget}` : ""}. ${v.message || ""}`), "_blank", "noopener"); };
  const fc = "mt-1 w-full border-b border-ivory/30 bg-transparent py-2 normal-case tracking-normal text-ivory outline-none focus:border-gold";
  const L = "block text-xs uppercase tracking-wide2 text-ivory/60";
  const E = (m?: string) => m && <p role="alert" className="text-xs text-gold">{m}</p>;
  return (<section id="contact" className="bg-ink px-5 py-24 text-ivory"><div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
    <div><p className="eyebrow">Kontakt</p><h2 className="mt-3 font-serif text-5xl md:text-6xl">Le të gjejmë vendin e duhur për ju.</h2>
      <p className="mt-6 max-w-md text-ivory/70">Kërkoni banesë ose lokal me qera në Gjilan? Na shkruani dhe do t’ju ndihmojmë të shihni opsionet e disponueshme.</p>
      <ul className="mt-8 space-y-2 text-ivory/80"><li><a href={site.phoneHref}>{site.phone}</a></li><li>{site.address}</li><li><a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li></ul>
      <a href={site.whatsapp} className="mt-8 inline-block bg-gold px-7 py-3.5 text-xs uppercase tracking-wide2 text-ink">Bisedo me ne</a></div>
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <input {...register("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className={L}>Emri i plotë<input {...register("name")} className={fc} /></label>{E(errors.name?.message)}
      <label className={L}>Telefoni<input {...register("phone")} type="tel" className={fc} /></label>{E(errors.phone?.message)}
      <label className={L}>Email<input {...register("email")} type="email" className={fc} /></label>{E(errors.email?.message)}
      <div className="grid grid-cols-2 gap-5">
        <label className={L}>Lloji<select {...register("type")} className={fc}><option className="text-ink" value="Banesë">Banesë</option><option className="text-ink" value="Lokal">Lokal</option></select></label>
        <label className={L}>Buxheti<input {...register("budget")} className={fc} /></label></div>
      <label className={L}>Mesazhi<textarea {...register("message")} rows={4} className={fc} /></label>{E(errors.message?.message)}
      <div className="flex flex-wrap gap-4">
        <button disabled={isSubmitting} className="bg-gold px-7 py-3.5 text-xs uppercase tracking-wide2 text-ink disabled:opacity-50">{isSubmitting ? "Duke dërguar…" : "Dërgo kërkesën"}</button>
        <button type="button" onClick={viaWa} className="border border-ivory/40 px-7 py-3.5 text-xs uppercase tracking-wide2">Dërgo përmes WhatsApp</button></div>
      <p aria-live="polite" className="text-sm text-gold">{state === "ok" && "Faleminderit! Kërkesa u dërgua."}{state === "err" && "Dërgimi dështoi. Provoni WhatsApp ose telefononi."}{state === "noendpoint" && "Formulari nuk është i lidhur ende. Përdorni WhatsApp ose telefonin."}</p>
    </form></div></section>);
}
