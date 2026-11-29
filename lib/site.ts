// Coordonnées et infos générales — source : catalogue d'offres C.R.E SARL 2026.
// TODO client : confirmer le numéro WhatsApp et l'adresse exacte de l'agence de Maroua.

export const site = {
  name: "C.R.E SARL",
  fullName: "Cameroon Reconciliation Enterprise",
  tagline: "Ingénierie • Construction • Technologies • Services",
  description:
    "C.R.E SARL accompagne vos projets au Cameroun : BTP et génie civil, topographie, bureau d'études techniques, télécommunications, industrie et maintenance.",
  phones: ["+237 699 37 10 11", "+237 677 60 36 67"],
  whatsapp: "237699371011",
  email: "csercom@yahoo.fr",
  agence: "Agence centrale — Domayo, Maroua",
  boitesPostales: ["B.P. 213 Kousséri", "B.P. 7070 Douala"],
  rccm: "RC/KSR/2015/B/043",
  niu: "M091512413912S",
  mapQuery: "Domayo, Maroua, Cameroun",
};

export const chiffres = [
  { valeur: "11 ans", label: "d'expérience depuis 2015" },
  { valeur: "7", label: "pôles de compétences" },
  { valeur: "1", label: "agence centrale équipée à Maroua" },
  { valeur: "+10", label: "donneurs d'ordre de référence" },
];

// TODO client : obtenir l'accord avant publication des noms (cf. note du document de structuration).
export const references = [
  "MTN Cameroun",
  "Orange Cameroun",
  "Huawei",
  "Ericsson",
  "IHS",
  "Tele Infra Cameroun",
  "P.A.D",
  "Omnium",
  "Prime Potomac",
  "Grpt AA Hatlad / JFA Construction",
  "SOPRIM",
  "D.P.S",
  "C-Golf",
];

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const whatsappHref = (text = "Bonjour C.R.E SARL, je souhaite un devis.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
