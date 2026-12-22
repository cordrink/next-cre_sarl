import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { poleImages, poles } from "@/lib/poles";
import { asset, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => poles.map((p) => ({ slug: p.id }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = poles.find((x) => x.id === slug);
  if (!p) return {};
  return {
    title: p.titre,
    description: `${p.resume} ${site.name}, Maroua, Cameroun.`,
    alternates: { canonical: `/services/${p.id}/` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const p = poles.find((x) => x.id === slug);
  if (!p) notFound();

  return (
    <>
      <PageHero src={asset(poleImages[p.id])} badge={`Pôle ${p.numero}`} titre={p.titre} texte={p.resume} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
        <h2 className="text-3xl font-bold text-ink">Nos prestations</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {p.prestations.map((s) => (
            <li key={s} className="flex gap-3 bg-surface p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-accent" />
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/contact/" className="rounded-full bg-accent px-6 py-3 font-semibold text-brand-dark hover:brightness-105">
            Demander un devis
          </Link>
        </div>
        </Reveal>

        <h2 className="mt-16 text-2xl font-bold text-ink">Nos autres pôles</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {poles.filter((x) => x.id !== p.id).map((x) => (
            <li key={x.id}>
              <Link href={`/services/${x.id}/`} className="block rounded-full border px-4 py-2 text-sm hover:border-brand hover:text-brand">
                {x.titre}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
