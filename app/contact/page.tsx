import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact et demande de devis",
  description: "Contactez C.R.E SARL à Maroua : téléphone, WhatsApp, e-mail ou formulaire de demande de devis.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h1 className="text-4xl font-bold">Contact &amp; devis</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Décrivez-nous votre projet : nous revenons vers vous rapidement avec une proposition adaptée.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-5">
        <div className="space-y-6 md:col-span-2">
          <div>
            <h2 className="font-semibold text-brand">Téléphone</h2>
            {site.phones.map((p) => (
              <a key={p} href={telHref(p)} className="block text-lg hover:text-brand">
                {p}
              </a>
            ))}
          </div>
          <div>
            <h2 className="font-semibold text-brand">WhatsApp</h2>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block rounded-full bg-[#25D366] px-5 py-2 font-semibold text-white hover:brightness-105"
            >
              Discuter sur WhatsApp
            </a>
          </div>
          <div>
            <h2 className="font-semibold text-brand">E-mail</h2>
            <a href={`mailto:${site.email}`} className="hover:text-brand">
              {site.email}
            </a>
          </div>
          <div>
            <h2 className="font-semibold text-brand">Adresse</h2>
            <p>{site.agence}</p>
            {site.boitesPostales.map((bp) => (
              <p key={bp} className="text-muted">
                {bp}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-surface p-6 md:col-span-3 md:p-8">
          <h2 className="mb-6 text-2xl font-bold text-brand">Demande de devis</h2>
          <ContactForm />
        </div>
      </section>

      <iframe
        title="Localisation C.R.E SARL"
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
        className="h-80 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  );
}
