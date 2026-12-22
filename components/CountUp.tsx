"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Compte de 0 à la valeur quand le chiffre apparaît ; "11 ans" -> 11 puis " ans". Le texte final est rendu côté serveur.
export function CountUp({ valeur }: { valeur: string }) {
  const [, avant, nombre, apres] = valeur.match(/^(\D*)(\d+)(.*)$/) ?? [valeur, valeur, "", ""];
  const cible = Number(nombre);
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(cible);

  useEffect(() => {
    if (!visible || reduce || !nombre) return;
    const a = animate(0, cible, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => a.stop();
  }, [visible, reduce, cible, nombre]);

  return (
    <span ref={ref}>
      {avant}
      {nombre ? n : ""}
      {apres}
    </span>
  );
}
