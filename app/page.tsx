import Image from "next/image";
import Link from "next/link";
import { asset, chiffres, references, site, telHref } from "@/lib/site";
import { poles } from "@/lib/poles";
import { ArrowRight, ArrowUpRight, ClipboardCheck, Compass, DraftingCompass, Factory, HardHat, Mountain, Package, Phone, RadioTower, Truck, type LucideIcon } from "lucide-react";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { HeroSlider } from "@/components/HeroSlider";
import { realisations } from "@/lib/realisations";
import { Badge } from "@/components/ui/badge";

const slides = [
  asset("/images/realisations/btp-dalot.webp"),
  asset("/images/news/c04.webp"),
  asset("/images/news/e06.webp"),
  asset("/images/news/e02.webp"),
  asset("/images/news/c06.webp"),
];

const icones: Record<string, LucideIcon> = {
  btp: HardHat,
  topographie: Compass,
  bet: DraftingCompass,
  telecom: RadioTower,
  industrie: Factory,
  commerce: Package,
  services: ClipboardCheck,
  engins: Truck,
  zones: Mountain,
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-dark text-white">
        <HeroSlider images={slides} />
        <div className="mx-auto max-w-6xl px-4 pb-32 pt-24 md:pb-40 md:pt-32">
          <Reveal><p className="text-sm font-semibold uppercase tracking-widest text-accent">{site.tagline}</p></Reveal>
          <Reveal delay={0.15}>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Construire, étudier et équiper vos projets au Cameroun
          </h1>
          </Reveal>
          <Reveal delay={0.3}>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            Depuis 2015, {site.name} met ses ingénieurs et techniciens au service des entreprises et institutions :
            génie civil, topographie, études techniques, télécommunications et maintenance industrielle.
          </p>
          </Reveal>
          <Reveal delay={0.45}>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="rounded-full bg-white px-6 py-3 font-semibold text-brand-dark shadow-sm hover:bg-white/90">
              Demander un devis
            </Link>
            <Link href="/realisations/" className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
              Voir nos réalisations
            </Link>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Chiffres clés, superposés au hero */}
      <section className="relative z-10 mx-auto -mt-14 max-w-6xl px-4">
        <Reveal className="grid grid-cols-2 shadow-lg md:grid-cols-4">
          {chiffres.map((c, i) => (
            <div key={c.label} className={`p-6 text-center ${i === 2 ? "bg-brand-dark text-white" : "bg-white"}`}>
              <p className={`text-3xl font-bold ${i === 2 ? "text-accent" : "text-brand"}`}><CountUp valeur={c.valeur} /></p>
              <p className={`mt-1 text-sm ${i === 2 ? "text-white/80" : "text-muted-foreground"}`}>{c.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Présentation */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-bold text-ink">Qui sommes-nous ?</h2>
          <p className="mt-4 text-muted-foreground">
            {site.fullName} ({site.name}) est une entreprise camerounaise pluridisciplinaire basée à Maroua. Notre talent :
            faire rimer qualité du service, rendement et respect des délais.
          </p>
          <p className="mt-4 text-muted-foreground">
            Notre équipe assure l&apos;étude, la conception et la réalisation de vos chantiers dans le respect des normes
            internationales de qualité et de sécurité, avec une politique HSE appliquée à tout notre personnel et à nos
            sous-traitants.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="grid grid-cols-2 gap-4">
          <Image src={asset("/images/realisations/btp-villa-r1.webp")} alt="Villa R+1 construite par C.R.E SARL" width={1280} height={720} className="h-full w-full object-cover" />
          <Image src={asset("/images/nouveau/p03.webp")} alt="Équipe C.R.E SARL sur chantier" width={1600} height={1200} className="h-full w-full object-cover" />
        </Reveal>
      </section>

      {/* Pôles */}
      <section id="activites" className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
          <h2 className="text-3xl font-bold text-ink">Nos 9 pôles de compétences</h2>
          <p className="mt-2 text-muted-foreground">Chaque pôle a sa page avec le détail des prestations.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 grid border sm:grid-cols-2 lg:grid-cols-3 [&>*]:border-b [&>*]:border-r">
            {poles.map((p, i) => {
              const Icon = icones[p.id];
              return (
                <Link key={p.id} href={`/services/${p.id}/`} className={`group block p-6 transition duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-lg ${i % 2 ? "bg-white" : "bg-surface"}`}>
                  <Icon className="size-12 text-muted-foreground" strokeWidth={1.25} />
                  <span className="mt-1 block text-sm font-bold text-accent">{p.numero}</span>
                  <h3 className="mt-1 text-lg font-bold text-ink">{p.titre}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.resume}</p>
                  <span className="mt-4 inline-flex items-center gap-1 border-b border-ink text-sm font-semibold text-ink">
                    Voir les prestations
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </Reveal>
          <Reveal className="mt-4 flex flex-wrap items-center justify-between gap-4 bg-brand-dark p-6 text-white">
            <h3 className="text-2xl font-bold">Un projet à concrétiser ?</h3>
            <a
              href={telHref(site.phones[0])}
              className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-6 font-semibold text-brand-dark shadow-md transition hover:-translate-y-0.5 hover:bg-white/90"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-brand text-white">
                <Phone className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-medium">Appelez-nous</span>
                {site.phones[0]}
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Aperçu des réalisations */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-ink">Nos chantiers récents</h2>
          <Link href="/realisations/" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-brand-dark">
            Toutes les réalisations
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {realisations.slice(0, 4).map((r) => (
            <li key={r.src}>
              <Link href="/realisations/" className="group block bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="relative block aspect-[3/4] overflow-hidden">
                  <Image src={r.src} alt={r.titre} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span className="flex items-center justify-between gap-2 bg-white px-4 py-4 text-sm font-semibold text-ink">
                  {r.titre}
                  <ArrowRight className="size-4 shrink-0 text-brand" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        </Reveal>
      </section>

      {/* Chantier en cours */}
      <section className="relative isolate overflow-hidden bg-brand-dark text-white">
        <Image src={asset("/images/news/c04.webp")} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Chantier en cours</p>
            <h2 className="mt-2 text-3xl font-bold">Suivez l&apos;avancement de notre chantier</h2>
          </div>
          <Link href="/chantier-en-cours/" className="rounded-full bg-accent px-6 py-3 font-semibold text-brand-dark hover:brightness-105">
            Voir le chantier
          </Link>
        </Reveal>
      </section>

      {/* Références */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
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
        </Reveal>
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
