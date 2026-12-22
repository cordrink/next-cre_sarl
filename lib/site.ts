export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

// Coordonnées et infos générales — source : catalogue d'offres C.R.E SARL 2026.
// TODO client : confirmer le numéro WhatsApp et l'adresse exacte de l'agence de Maroua.

export const site = {
  // TODO client : confirmer le nom de domaine définitif (sert aux URL canoniques, au sitemap et à Open Graph).
  url: "https://cre.com",
  name: "C.R.E SARL",
  fullName: "Cameroon Reconciliation Enterprise",
  tagline: "Ingénierie • Construction • Technologies • Services",
  description:
    "C.R.E SARL accompagne vos projets au Cameroun : BTP et génie civil, topographie, bureau d'études techniques, télécommunications, industrie et maintenance.",
  phones: ["+237 699 37 10 11", "+237 677 60 36 67"],
  whatsapp: "237699371011",
  email: "csercom@yahoo.fr",
  facebook: "https://www.facebook.com/profile.php?id=61597575865880",
  agence: "Agence centrale — Domayo, Maroua",
  boitesPostales: ["B.P. 213 Kousséri", "B.P. 7070 Douala"],
  rccm: "RC/KSR/2015/B/043",
  niu: "M091512413912S",
  mapQuery: "Domayo, Maroua, Cameroun",
};

export const chiffres = [
  { valeur: "11 ans", label: "d'expérience depuis 2015" },
  { valeur: "9", label: "pôles de compétences" },
  { valeur: "1", label: "agence centrale équipée à Maroua" },
  { valeur: "+10", label: "donneurs d'ordre de référence" },
];

// TODO client : obtenir l'accord avant publication des noms (cf. note du document de structuration).
// logo : chemin dans public/images/references/ (ex. "/images/references/mtn.png"). Sans logo, le nom est affiché.
export const references: { name: string; logo?: string }[] = [
  { name: "MTN Cameroun", logo: asset("/images/references/MTN_Logo.svg") },
  { name: "Orange Cameroun", logo: asset("/images/references/Orange_logo.svg") },
  { name: "Huawei", logo: asset("/images/references/Huawei-Logo.wine.svg") },
  { name: "Ericsson", logo: asset("/images/references/Ericsson-Logo.wine.svg") },
  { name: "IHS", logo: asset("/images/references/IHS_Markit_logo.svg") },
  { name: "Tele Infra Cameroun", logo: asset("/images/references/logo%20teleinfra.webp") },
  { name: "P.A.D", logo: asset("/images/references/port-autonome-de-douala-logo-png_seeklogo-440536.png") },
  { name: "Omnium" },
  { name: "Prime Potomac" },
  { name: "Grpt AA Hatlad / JFA Construction" },
  { name: "SOPRIM" },
  { name: "D.P.S" },
  { name: "C-Golf" },
];

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const whatsappHref = (text = "Bonjour C.R.E SARL, je souhaite un devis.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
