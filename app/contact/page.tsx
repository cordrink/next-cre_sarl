import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import Image from "next/image";
import { Headset, MailOpen, Monitor, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { asset, site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact et demande de devis",
  description: "Contactez C.R.E SARL à Maroua : téléphone, WhatsApp, e-mail ou formulaire de demande de devis.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        src={asset("/images/nouveau/p02.webp")}
        badge="Contact"
        titre="Parlons de votre projet"
        texte="Nous sommes à votre écoute pour comprendre vos besoins et vous répondre rapidement."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-ink">Nous joindre</h2>
        <div className="mt-10 grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
          <Canal icon={Monitor} titre="Demande en ligne" texte="Décrivez votre projet via le formulaire ci-dessous.">
            <a href="#devis" className={pill}>Écrire un message</a>
          </Canal>
          <Canal icon={Headset} titre="Appelez-nous" texte={site.horaires.join(" · ")}>
            {site.phones.map((p) => (
              <a key={p} href={telHref(p)} className={pill}>{p}</a>
            ))}
          </Canal>
          <Canal icon={MailOpen} titre="Écrivez-nous" texte="Réponse rapide par e-mail, WhatsApp ou Facebook.">
            <a href={`mailto:${site.email}`} className={pill}>{site.email}</a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={pill}>WhatsApp</a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className={pill}>Facebook</a>
          </Canal>
        </div>
      </section>

      <section id="devis" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-16">
        <div className="grid overflow-hidden bg-surface md:grid-cols-2">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-ink">Demande de devis</h2>
            <p className="mb-6 mt-2 text-sm text-muted-foreground">
              Remplissez le formulaire : notre équipe vous répond dans les meilleurs délais.
            </p>
            <ContactForm />
          </div>
          <div className="relative min-h-72">
            <Image src={asset("/images/nouveau/p03.webp")} alt="Équipe C.R.E SARL sur chantier" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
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

const pill = "mt-2 inline-block rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark";

function Canal({ icon: Icon, titre, texte, children }: { icon: typeof Phone; titre: string; texte: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1 px-6 py-8 text-center">
      <Icon className="size-10 text-muted-foreground" strokeWidth={1.25} />
      <h3 className="mt-3 text-xl font-bold text-ink">{titre}</h3>
      <p className="mb-3 text-sm text-muted-foreground">{texte}</p>
      {children}
    </div>
  );
}
