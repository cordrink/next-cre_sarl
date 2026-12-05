import Image from "next/image";

// Bandeau de page façon design : photo, pastille, titre et accroche.
export function PageHero({ src, badge, titre, texte }: { src: string; badge: string; titre: string; texte: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark text-white">
      <Image src={src} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
      <div className="mx-auto flex min-h-[340px] max-w-6xl flex-col justify-end px-4 py-14 md:min-h-[420px]">
        <span className="w-fit rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-dark">
          <span className="mr-2 inline-block size-2.5 rounded-full bg-accent" />
          {badge}
        </span>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">{titre}</h1>
        <p className="mt-4 max-w-xl text-white/85">{texte}</p>
      </div>
    </section>
  );
}
