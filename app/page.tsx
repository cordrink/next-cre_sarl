import Image from "next/image";
import Link from "next/link";
import { chiffres, references, site } from "@/lib/site";
import { poles } from "@/lib/poles";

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
            <Link href="/contact/" className="rounded-full bg-accent px-6 py-3 font-semibold text-brand-dark hover:brightness-110">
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
              <p className="text-sm text-muted">{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Présentation */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-brand">Qui sommes-nous ?</h2>
          <p className="mt-4 text-muted">
            {site.fullName} ({site.name}) est une entreprise camerounaise pluridisciplinaire basée à Maroua. Notre talent :
            faire rimer qualité du service, rendement et respect des délais.
          </p>
          <p className="mt-4 text-muted">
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
          <p className="mt-2 text-muted">Cliquez sur un pôle pour voir le détail des prestations.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {poles.map((p) => (
              <details key={p.id} className="group rounded-2xl bg-white p-6 shadow-sm open:shadow-md">
                <summary className="cursor-pointer list-none">
                  <span className="text-sm font-bold text-accent">{p.numero}</span>
                  <h3 className="mt-1 text-lg font-semibold">{p.titre}</h3>
                  <p className="mt-2 text-sm text-muted">{p.resume}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-brand group-open:hidden">Voir les prestations +</span>
                </summary>
                <ul className="mt-4 space-y-1 border-t border-black/5 pt-4 text-sm">
                  {p.prestations.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="text-accent">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Références */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold text-brand">Ils nous font confiance</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {references.map((r) => (
            <li key={r} className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium">
              {r}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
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
      </section>
    </>
  );
}
