"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Fond du hero : fondu enchaîné toutes les 5 s ; fixe si l'utilisateur réduit les animations.
export function HeroSlider({ images }: { images: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <div className="absolute inset-0 -z-10" aria-hidden>
      {images.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={n === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${n === i ? "opacity-50" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
