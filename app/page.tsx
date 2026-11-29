import Image from "next/image";
import Link from "next/link";
import { chiffres, references, site } from "@/lib/site";
import { poles } from "@/lib/poles";
import { Check, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-dark text-white">
        <Image
          src="/images/realisations/btp-dalot.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
        />
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{site.tagline}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Construire, étudier et équiper vos projets au Cameroun
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            Depuis 2015, {site.name} met ses ingénieurs et techniciens au service des entreprises et institutions :
            génie civil, topographie, études techniques, télécommunications et maintenance industrielle.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="rounded-full bg-white px-6 py-3 font-semibold text-brand-dark shadow-sm hover:bg-white/90">
              Demander un devis
            </Link>
            <Link href="/realisations/" className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
              Voir nos réalisations
            </Link>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="border-b border-black/5 bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {chiffres.map((c) => (
            <div key={c.label}>
              <p className="text-3xl font-bold text-brand">{c.valeur}</p>
              <p className="text-sm text-muted-foreground">{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Présentation */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-brand">Qui sommes-nous ?</h2>
          <p className="mt-4 text-muted-foreground">
            {site.fullName} ({site.name}) est une entreprise camerounaise pluridisciplinaire basée à Maroua. Notre talent :
            faire rimer qualité du service, rendement et respect des délais.
          </p>
          <p className="mt-4 text-muted-foreground">
            Notre équipe assure l&apos;étude, la conception et la réalisation de vos chantiers dans le respect des normes
            internationales de qualité et de sécurité, avec une politique HSE appliquée à tout notre personnel et à nos
            sous-traitants.
          </p>
        </div>
        <Image
          src="/images/realisations/btp-villa-r1.webp"
          alt="Villa R+1 construite par C.R.E SARL"
          width={1280}
          height={720}
          className="rounded-2xl shadow-lg"
        />
      </section>

      {/* Pôles */}
      <section id="activites" className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-brand">Nos 7 pôles de compétences</h2>
          <p className="mt-2 text-muted-foreground">Cliquez sur un pôle pour voir le détail des prestations.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {poles.map((p) => (
              <Card key={p.id} className="gap-0 py-0 shadow-sm transition-shadow hover:shadow-md">
                <details className="group">
                  <summary className="cursor-pointer list-none py-6 [&::-webkit-details-marker]:hidden">
                    <CardHeader className="px-6">
                      <span className="text-sm font-bold text-accent">{p.numero}</span>
                      <CardTitle className="text-lg font-semibold">{p.titre}</CardTitle>
                      <CardDescription>{p.resume}</CardDescription>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand">
                        <span className="group-open:hidden">Voir les prestations</span>
                        <span className="hidden group-open:inline">Masquer</span>
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                      </span>
                    </CardHeader>
                  </summary>
                  <CardContent className="px-6 pb-6">
                    <ul className="space-y-2 border-t pt-4 text-sm">
                      {p.prestations.map((s) => (
                        <li key={s} className="flex gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </details>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Références */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold text-brand">Ils nous font confiance</h2>
        <ul className="mt-8 flex flex-wrap items-center gap-6">
          {references.map((r) => (
            <li key={r.name}>
              {r.logo ? (
                <Image src={r.logo} alt={r.name} title={r.name} width={180} height={75} className="h-18 w-auto object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
              ) : (
                <Badge variant="outline" className="h-auto px-4 py-2 text-sm">
                  {r.name}
                </Badge>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA
      <section className="bg-brand text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold">Un projet en vue ?</h2>
            <p className="mt-1 text-white/80">Parlons-en : devis gratuit et réponse rapide.</p>
          </div>
          <Link href="/contact/" className="rounded-full bg-accent px-6 py-3 font-semibold text-brand-dark hover:brightness-110">
            Nous contacter
          </Link>
        </div>
      </section>*/}
    </>
  );
}
