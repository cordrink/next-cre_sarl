import Link from "next/link";
import { asset, site, telHref } from "@/lib/site";
import "./Footer.css"
import {Card, CardDescription, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-15 px-4 py-12 md:grid-cols-4">
        <div>
          <Image src={asset("/images/logo-cre.png")} alt="Logo C.R.E" width={120} height={80} priority />
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-1 text-sm">{site.fullName}</p>
          <p className="mt-3 text-sm text-accent">{site.tagline}</p>
        </div>
        <div className="text-sm md:pr-8">
          <p className="mb-2 border-b border-accent pb-3 text-lg font-semibold text-white">Liens rapides</p>
          <ul className="flex flex-col [&>*]:border-b [&>*]:border-white/10 [&>*]:py-2.5 [&>*:last-child]:border-b-0">
            <Link href="/" className="block hover:text-white">L&apos;entreprise</Link>
            <Link href="/realisations/" className="block hover:text-white">Réalisations</Link>
            <Link href="/chantier-en-cours/" className="block hover:text-white">Chantier en cours</Link>
            <Link href="/contact/" className="block hover:text-white">Contact</Link>
          </ul>
        </div>
        <div className="text-sm md:pr-8">
          <p className="mb-2 border-b border-accent pb-3 text-lg font-semibold text-white">Contact</p>
          <ul className="flex flex-col [&>*]:border-b [&>*]:border-white/10 [&>*]:py-2.5 [&>*:last-child]:border-b-0">
            {site.phones.map((p) => (
                <a key={p} href={telHref(p)} className="flex items-center gap-2 hover:text-white">
                  <Phone className="size-4 shrink-0 text-accent" aria-hidden />
                  {p}
                </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-4 shrink-0 text-accent" aria-hidden />
              {site.email}
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-accent" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" />
              </svg>
              Facebook
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {site.agence}
            </p>
          </ul>
        </div>
        <div className="flex flex-col gap-3 self-center">
        <Card className="h-fit gap-2 border border-white bg-brand-dark px-4 py-3">
          <CardTitle className="font-semibold text-white">Un projet en vue ?</CardTitle>
          <CardDescription className="text-white">Parlons-en : devis gratuit et réponse rapide.</CardDescription>
          <Link href="/contact/" className="block">
            <Button className="w-full">Nous contacter</Button>
          </Link>
        </Card>
        <Card className="h-fit gap-1 border border-white bg-brand-dark px-4 py-3">
          <CardTitle className="flex items-center gap-2 font-semibold text-white">
            <Clock className="size-4 text-accent" aria-hidden /> Horaires d&apos;ouverture
          </CardTitle>
          <ul className="text-sm leading-snug text-white">
            {site.horaires.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </Card>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs">
        © 2026 {site.name} — RCCM {site.rccm} — NIU {site.niu}
      </div>
    </footer>
  );
}
