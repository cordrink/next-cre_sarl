import Link from "next/link";
import { site, telHref } from "@/lib/site";
import "./Footer.css"
import {Card, CardDescription, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-15 px-4 py-12 md:grid-cols-4">
        <div>
          <Image src="/images/logo-cre.png" alt="Logo C.R.E" width={120} height={80} priority />
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-1 text-sm">{site.fullName}</p>
          <p className="mt-3 text-sm text-accent">{site.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="mb-4 font-semibold text-white">Liens Rapide</p>
          <ul className="list-disc flex flex-col gap-2">
            <Link href="/" className="block hover:text-white">L&apos;entreprise</Link>
            <Link href="/realisations/" className="block hover:text-white">Réalisations</Link>
            <Link href="/contact/" className="block hover:text-white">Contact</Link>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-white">Contact</p>
          <ul className="list-disc flex flex-col gap-2">
            {site.phones.map((p) => (
                <a key={p} href={telHref(p)} className="block hover:text-white">
                  {p}
                </a>
            ))}
            <a href={`mailto:${site.email}`} className="block hover:text-white">
              {site.email}
            </a>
            <p className="mt-2">{site.agence}</p>
          </ul>
        </div>
        <Card className={"bg-brand-dark border border-white p-4"}>
          <CardTitle className="mb-2 font-semibold text-white">Un projet en vue ?</CardTitle>
          <CardDescription className="text-white">Parlons-en : devis gratuit et réponse rapide.</CardDescription>
          <Button>Nous contacter</Button>
        </Card>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs">
        © 2026 {site.name} — RCCM {site.rccm} — NIU {site.niu}
      </div>
    </footer>
  );
}
