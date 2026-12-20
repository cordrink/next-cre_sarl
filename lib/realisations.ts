import { asset } from "@/lib/site";
// Galerie — images dans public/images/realisations (WebP, max 1600 px).
// Pour ajouter une réalisation : déposer le .webp puis ajouter une ligne ici.
// TODO client : valider chaque photo et compléter lieu / année si possible.

export const categories = [
  "BTP & génie civil",
  "Études & topographie",
  "Structures métalliques",
  "Industrie & échafaudage",
  "Télécom & terrain",
  "Engins lourds",
  "Zones à accès difficile",
] as const;

export type Categorie = (typeof categories)[number];

export type Realisation = {
  src: string;
  titre: string;
  categorie: Categorie;
  width: number;
  height: number;
};

const r = (file: string, titre: string, categorie: Categorie, width: number, height: number): Realisation => ({
  src: asset(`/images/realisations/${file}.webp`),
  titre,
  categorie,
  width,
  height,
});

export const realisations: Realisation[] = [
  r("btp-villa-r1", "Construction d'une villa R+1", "BTP & génie civil", 1280, 720),
  r("btp-dalot", "Réalisation d'un dalot", "BTP & génie civil", 1600, 1200),
  r("btp-pont", "Ouvrage de franchissement", "BTP & génie civil", 812, 633),
  r("btp-caniveau", "Caniveau en béton armé", "BTP & génie civil", 768, 1280),
  r("btp-coffrage-fondation", "Coffrage de fondations", "BTP & génie civil", 1280, 960),
  r("btp-ferraillage-ouvrage", "Ferraillage d'ouvrage hydraulique", "BTP & génie civil", 1600, 720),
  r("btp-radier-ferraille", "Radier ferraillé", "BTP & génie civil", 1280, 768),
  r("btp-hourdis-dalle", "Dalle à hourdis", "BTP & génie civil", 960, 720),
  r("btp-dalle-chantier", "Dalle en cours de réalisation", "BTP & génie civil", 550, 293),
  r("btp-tranchee", "Fondations après épuisement", "BTP & génie civil", 399, 598),
  r("etudes-leve-gnss", "Levé topographique au GNSS", "Études & topographie", 720, 1600),
  r("etudes-plan-architectural", "Plan architectural", "Études & topographie", 429, 350),
  r("metal-charpente", "Charpente métallique", "Structures métalliques", 1600, 1200),
  r("metal-hangar", "Hangar en structure métallique", "Structures métalliques", 1300, 505),
  r("indus-chaudronnerie", "Chaudronnerie", "Industrie & échafaudage", 810, 1080),
  r("indus-manutention", "Manutention de pièces métalliques", "Industrie & échafaudage", 1080, 607),
  r("indus-maintenance-offshore", "Maintenance industrielle offshore", "Industrie & échafaudage", 715, 537),
  r("indus-echafaudage-chateau-eau", "Échafaudage sur château d'eau", "Industrie & échafaudage", 809, 1080),
  r("indus-echafaudage-cheminee", "Échafaudage sur cheminée", "Industrie & échafaudage", 432, 768),
  r("indus-echafaudage-pylone", "Échafaudage sur pylône", "Industrie & échafaudage", 540, 960),
  r("indus-echafaudage-interieur", "Échafaudage intérieur", "Industrie & échafaudage", 715, 402),
  r("indus-echafaudage-stock", "Matériel d'échafaudage", "Industrie & échafaudage", 585, 1040),
  r("terrain-technicienne-ihs", "Intervention sur site IHS", "Télécom & terrain", 725, 1280),
  r("telecom-technicien-site", "Technicien sur site télécom", "Télécom & terrain", 540, 960),
  r("telecom-equipe-site-1", "Équipe d'intervention télécom", "Télécom & terrain", 540, 960),
  r("telecom-equipe-site-2", "Contrôle des équipements avant intervention", "Télécom & terrain", 540, 960),
  r("terrain-equipe-epi", "Équipe équipée (EPI)", "Télécom & terrain", 810, 1080),
  r("terrain-outillage", "Outillage et trousse de sécurité", "Télécom & terrain", 720, 1280),
  r("terrain-logistique-maroua", "Acheminement de matériel — Maroua", "Télécom & terrain", 960, 544),
  r("terrain-logistique-2", "Logistique chantier", "Télécom & terrain", 960, 544),
  r("../nouveau/p01", "Intervention sur structure en hauteur", "Industrie & échafaudage", 1600, 2133),
  r("../nouveau/p02", "Maintenance de groupe électrogène", "Industrie & échafaudage", 1600, 1200),
  r("../nouveau/p03", "Pose de portail métallique", "Structures métalliques", 1600, 1200),
  r("../nouveau/p09", "Portes métalliques à persiennes", "Structures métalliques", 1600, 1600),
  r("../nouveau/p10", "Protection métallique de fenêtre", "Structures métalliques", 1600, 1600),
  r("../nouveau/p06", "Marquage routier", "BTP & génie civil", 1600, 1600),
  r("../nouveau/p08", "Réhabilitation d'un local technique", "BTP & génie civil", 1600, 1600),
  r("../nouveau/p07", "Technicien C.R.E en intervention", "Télécom & terrain", 1600, 1600),
  r("../news/e01", "Compacteur Shantui", "Engins lourds", 468, 1040),
  r("../news/e04", "Pelle hydraulique en terrain escarpé", "Engins lourds", 720, 1280),
  r("../news/e05", "Bulldozer Shantui", "Engins lourds", 720, 540),
  r("../news/e06", "Bulldozer sur chenilles", "Engins lourds", 1280, 963),
  r("../news/e09", "Bulldozer SC 16", "Engins lourds", 963, 1280),
  r("../news/e02", "Tracteur porte-engins", "Engins lourds", 1040, 468),
  r("../news/e03", "Camion grue", "Engins lourds", 1040, 468),
  r("../news/e08", "Camion benne", "Engins lourds", 720, 882),
  r("../news/g04", "Équipe escortée en zone sécurisée", "Zones à accès difficile", 720, 1280),
  r("../news/g05", "Intervention sous escorte", "Zones à accès difficile", 720, 1280),
  r("../news/g06", "Matériel de mesure et de fibre optique", "Télécom & terrain", 607, 1080),
];
