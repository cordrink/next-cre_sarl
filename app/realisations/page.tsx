import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { asset } from "@/lib/site";
import { realisations } from "@/lib/realisations";

export const metadata: Metadata = {
  title: "Nos réalisations",
  description: "Chantiers et interventions de C.R.E SARL : génie civil, topographie, structures métalliques, industrie et télécoms.",
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        src={asset("/images/realisations/btp-pont.webp")}
        badge="Réalisations"
        titre="Nos chantiers en images"
        texte="Un aperçu de nos interventions sur le terrain, du génie civil aux infrastructures télécoms."
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Gallery items={realisations} />
      </section>
    </>
  );
}
