import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        <Card className="h-fit gap-6 py-6 md:col-span-2">
          <CardContent className="space-y-6 px-6 text-base">
            <InfoBloc icon={Phone} titre="Téléphone">
              {site.phones.map((p) => (
                <a key={p} href={telHref(p)} className="block hover:text-brand">
                  {p}
                </a>
              ))}
            </InfoBloc>
            <InfoBloc icon={MessageCircle} titre="WhatsApp">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block rounded-full bg-[#25D366] px-5 py-2 text-sm font-semibold text-white hover:brightness-105"
              >
                Discuter sur WhatsApp
              </a>
            </InfoBloc>
            <InfoBloc icon={Mail} titre="E-mail">
              <a href={`mailto:${site.email}`} className="break-all hover:text-brand">
                {site.email}
              </a>
            </InfoBloc>
            <InfoBloc icon={MapPin} titre="Adresse">
              <p>{site.agence}</p>
              {site.boitesPostales.map((bp) => (
                <p key={bp} className="text-muted-foreground">
                  {bp}
                </p>
              ))}
            </InfoBloc>
          </CardContent>
        </Card>

        <Card className="gap-6 py-6 shadow-sm md:col-span-3 md:py-8">
          <CardHeader className="px-6 md:px-8">
            <CardTitle className="text-2xl font-bold text-brand">Demande de devis</CardTitle>
          </CardHeader>
          <CardContent className="px-6 md:px-8">
            <ContactForm />
          </CardContent>
        </Card>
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

function InfoBloc({ icon: Icon, titre, children }: { icon: typeof Phone; titre: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-brand">
        <Icon className="size-5" />
      </span>
      <div>
        <h2 className="font-semibold text-brand">{titre}</h2>
        {children}
      </div>
    </div>
  );
}
