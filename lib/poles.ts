// Les 7 pôles — source : « Proposition de structuration des activités ».
// Topographie et BET sont volontairement placés juste après le BTP (recommandation du document).

export type Pole = {
  id: string;
  numero: string;
  titre: string;
  resume: string;
  prestations: string[];
};

export const poles: Pole[] = [
  {
    id: "btp",
    numero: "01",
    titre: "BTP – Génie civil et construction",
    resume: "Construction, réhabilitation et infrastructures, de la fondation à la livraison.",
    prestations: [
      "Bâtiments publics, privés et industriels",
      "Travaux routiers et aménagements urbains",
      "Ouvrages hydrauliques et d'assainissement",
      "Ponts, dalots et buses",
      "Fondations superficielles et profondes",
      "Dalles et ouvrages en béton armé",
      "Rénovation et réhabilitation de bâtiments",
      "Hangars, entrepôts et structures métalliques",
    ],
  },
  {
    id: "topographie",
    numero: "02",
    titre: "Topographie, géomatique et foncier",
    resume: "Levés, implantation, contrôle et cartographie par GNSS, GPS et station totale.",
    prestations: [
      "Levés topographiques et cartographiques",
      "Réseaux géodésiques et polygonales",
      "Nivellement direct et indirect",
      "Implantation d'ouvrages, d'axes routiers et de plateformes",
      "Cubatures, métrés et profils en long / en travers",
      "Plans topographiques et de récolement",
      "Bornage et délimitation foncière",
      "SIG, cartographie numérique, MNT / MNS",
    ],
  },
  {
    id: "bet",
    numero: "03",
    titre: "Bureau d'Études Techniques (BET)",
    resume: "Études, conception et assistance technique pour sécuriser vos projets dès l'amont.",
    prestations: [
      "Études de faisabilité et d'impact",
      "Études géotechniques et reconnaissance des sols",
      "Conception routière et dimensionnement des chaussées",
      "Structures béton armé et métalliques",
      "Conception architecturale et plans d'exécution",
      "CAO / DAO et modélisation 2D/3D",
      "Dossiers d'appel d'offres et DQE",
      "Suivi des travaux et contrôle qualité",
    ],
  },
  {
    id: "telecom",
    numero: "04",
    titre: "Télécommunications",
    resume: "Infrastructures, réseaux et équipements télécoms : déploiement et maintenance.",
    prestations: [
      "Audit de sites télécoms (état des lieux, conformité, relevés techniques)",
      "Études et conception d'infrastructures télécoms",
      "Construction et installation de pylônes",
      "Déploiement de fibre optique",
      "Génie civil télécom",
      "Antennes, équipements radio et BTS",
      "Câblage, raccordement et transmission",
      "Maintenance préventive et corrective",
      "Supervision de projets télécoms",
    ],
  },
  {
    id: "industrie",
    numero: "05",
    titre: "Industries métalliques et maintenance",
    resume: "Métallerie, tuyauterie, échafaudage et maintenance industrielle.",
    prestations: [
      "Soudure industrielle et chaudronnerie",
      "Charpentes et structures métalliques",
      "Tuyauterie industrielle",
      "Montage et démontage d'échafaudages",
      "Maintenance industrielle",
      "Électricité industrielle",
      "Équipements électromécaniques",
    ],
  },
  {
    id: "commerce",
    numero: "06",
    titre: "Commerce général et fournitures",
    resume: "Approvisionnement, import-export et livraison sur commande.",
    prestations: [
      "Import-export de marchandises",
      "Matériels informatiques et télécoms",
      "Matériels de construction",
      "Matériels topographiques et géodésiques",
      "Équipements industriels, électriques et électroniques",
      "Achat et livraison sur commande",
    ],
  },
  {
    id: "services",
    numero: "07",
    titre: "Services, audit et conseil",
    resume: "Assistance, expertise et accompagnement de vos équipes et chantiers.",
    prestations: [
      "Assistance à maîtrise d'ouvrage et d'œuvre",
      "Audit technique et contrôle qualité",
      "Conseil HSE (sécurité et environnement)",
      "Suivi et coordination de projets",
      "Formation et renforcement des capacités",
      "Restauration collective et service traiteur",
    ],
  },
  {
    id: "engins",
    numero: "08",
    titre: "Location d'engins lourds",
    resume: "Engins de terrassement et de transport avec opérateurs, pour vos chantiers.",
    prestations: [
      "Bulldozers et engins de terrassement",
      "Compacteurs (rouleaux vibrants)",
      "Pelles hydrauliques",
      "Camions bennes et porte-engins",
      "Camions grue",
      "Location avec opérateur, à la journée ou au projet",
    ],
  },
  {
    id: "zones",
    numero: "09",
    titre: "Travaux en zones à accès difficile",
    resume: "Interventions en terrain isolé ou sécurisé, avec logistique et protection adaptées.",
    prestations: [
      "Acheminement de matériel et d'équipes en site isolé",
      "Interventions sous escorte en zone sécurisée",
      "Installation de chantier autonome",
      "Travaux sur terrain accidenté ou escarpé",
      "Application stricte des règles HSE",
    ],
  },
];

// Photo d'illustration de chaque pôle (page /services/[slug]/).
export const poleImages: Record<string, string> = {
  btp: "/images/realisations/btp-villa-r1.webp",
  topographie: "/images/realisations/etudes-leve-gnss.webp",
  bet: "/images/realisations/etudes-plan-architectural.webp",
  telecom: "/images/realisations/telecom-equipe-site-1.webp",
  industrie: "/images/realisations/indus-echafaudage-cheminee.webp",
  commerce: "/images/realisations/terrain-logistique-maroua.webp",
  services: "/images/realisations/terrain-equipe-epi.webp",
  engins: "/images/news/e06.webp",
  zones: "/images/news/e04.webp",
};
