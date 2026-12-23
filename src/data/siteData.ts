export const SITE_INFO = {
  brandName: 'Artisan Reynierprotoit',
  shortBrand: 'Reynier Pro Toit',
  contactName: 'Cédric Reynier',
  legalName: 'Artisan Reynierprotoit / Reynier Pro Toit',
  legalForm: 'Activité artisanale (rattachement juridique à confirmer)',
  siren: '819 947 458',
  siret: '819 947 458 00017',
  apeCode: '4339Z',
  apeLabel: 'Autres travaux de finition (à confirmer)',
  slogan:
    'Artisan couvreur à Crécy-la-Chapelle (77580) et dans le Pays Créçois : couverture, rénovation de toiture, recherche de fuites, démoussage, zinguerie, étanchéité, façades et maçonnerie.',
  phoneDisplay: '06 12 80 07 55',
  phoneHref: 'tel:+33612800755',
  streetAddress: '51 bis route de Férolles',
  postalCode: '77580',
  city: 'Crécy-la-Chapelle',
  department: 'Seine-et-Marne (77)',
  region: 'Pays Créçois & Vallée du Grand Morin · Seine-et-Marne (77)',
  hoursShort: 'Sur rendez-vous · Devis gratuit',
  hoursDetail: 'Contrôle de toiture, déplacement et devis gratuits annoncés (conditions à confirmer)',
  emergencyNote: 'Recherche et réparation de fuites · Intervention sur appel',
  addressNote:
    '51 bis route de Férolles, 77580 Crécy-la-Chapelle · Déplacements dans les communes environnantes de Seine-et-Marne (77).',
  ratingLocal: '4,9/5',
  reviewsLocalCount: 12,
  ratingLocalSource: 'Fiche locale consultée (12 avis)',
  ratingAllovoisins: '4/5',
  reviewsAllovoisinsCount: 1,
  ratingAllovoisinsNote:
    'Note distincte sur AlloVoisins (1 avis précisant que le chantier n’a finalement pas été confié à l’artisan) — non fusionnée avec la fiche locale.',
  directoryLinks: {
    proxiArtisan: 'https://proxiartisan.fr/fiche/artisan-reynierprotoit-crecy-la-chapelle/',
    allovoisins: 'https://www.allovoisins.com/p/cedricreynier',
    annuaireArtisans: 'https://annuaire-artisans-france.fr/fiche/artisan-reynierprotoit-crecy-la-chapelle/',
  },
};

export const IMAGES = {
  heroRoof: '/src/assets/images/hero_toiture_brunoy_1797756954594.jpg',
  couvertureChantier: '/src/assets/images/couverture_tuiles_chantier_1797756955719.jpg',
  roofingRepair: '/assets/laurot/hero-roofing-DAjxC5DV.jpg',
  demoussageAvantApres: '/src/assets/images/demoussage_nettoyage_toiture_1797756955745.jpg',
  traitementDalep: '/assets/laurot/service-traitement-B79Gec1k.jpg',
  poseVelux: '/src/assets/images/pose_velux_toiture_1797756956268.jpg',
  serviceZinguerie: '/assets/laurot/service-zinguerie-C2BRMEsw.jpg',
  serviceEtancheite: '/assets/laurot/service-etancheite-CJuFkn8R.jpg',
  serviceReparation: '/assets/laurot/service-reparation-DCySCTlp.jpg',
  peintureToiture: '/src/assets/images/peinture_toiture_renovation_1797756957348.jpg',
  facadeChantier: '/src/assets/images/ravalement_facade_enduit_1797756956919.jpg',
  renovationAvantApres: '/assets/laurot/reparation-toiture-XPzUpPXX.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'couverture' | 'facade';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const ROOFING_SERVICES: ServiceItem[] = [
  {
    id: 'couverture-renovation-toiture',
    index: '01',
    category: 'couverture',
    title: 'Travaux de couverture et rénovation de toiture',
    shortTitle: 'Couverture & rénovation',
    tagline: 'Réfection partielle ou complète de toiture en tuiles à Crécy-la-Chapelle et dans le 77.',
    description:
      'Pour une couverture vieillissante, poreuse ou endommagée, Artisan Reynierprotoit réalise les travaux de couverture et de rénovation de toiture. Chaque intervention débute par un contrôle de toiture et un devis clair avant lancement des travaux.',
    image: IMAGES.couvertureChantier,
    imageAlt: 'Artisan couvreur réalisant la pose et la rénovation de tuiles en Seine-et-Marne',
    deliverables: [
      'Contrôle de toiture et diagnostic de l’état des tuiles',
      'Dépose des éléments abîmés et reprise du support',
      'Pose de tuiles adaptées aux maisons briardes et pavillons',
      'Finitions soignées de faîtage, rives et raccords',
    ],
    idealFor: 'Toiture ancienne, tuiles poreuses ou cassées, projet de rénovation globale.',
    estimatedDelay: 'Sur devis après visite',
  },
  {
    id: 'recherche-reparation-fuites',
    index: '02',
    category: 'couverture',
    title: 'Recherche et réparation de fuites',
    shortTitle: 'Recherche de fuites',
    tagline: 'Localisation des infiltrations et remise en état rapide des tuiles, solins et faîtages.',
    description:
      'Une tuile déplacée, un raccord fatigué ou un faîtage fissuré peut entraîner une infiltration d’eau. Nous recherchons l’origine de la fuite et effectuons les réparations nécessaires pour préserver durablement votre charpente et vos intérieurs.',
    image: IMAGES.serviceReparation,
    imageAlt: 'Réparation de tuiles et recherche de fuite de toiture en Seine-et-Marne',
    deliverables: [
      'Inspection des versants, noues, rives et points singuliers',
      'Identification précise de l’origine de l’infiltration',
      'Remplacement des tuiles cassées ou déplacées',
      'Reprise des joints, faîtages et raccords sensibles',
    ],
    idealFor: 'Infiltration après intempéries, auréole au plafond, tuiles glissées.',
    estimatedDelay: 'Intervention rapide sur appel',
  },
  {
    id: 'nettoyage-demoussage-toiture',
    index: '03',
    category: 'couverture',
    title: 'Nettoyage et démoussage de toiture',
    shortTitle: 'Nettoyage & démoussage',
    tagline: 'Élimination des mousses, lichens et dépôts végétaux sans fragiliser les tuiles.',
    description:
      'Dans la vallée du Grand Morin et les secteurs boisés autour de Crécy-la-Chapelle, les mousses retiennent l’humidité et fragilisent les tuiles avec le gel. Un nettoyage et un démoussage adaptés redonnent propreté et longévité à votre couverture.',
    image: IMAGES.demoussageAvantApres,
    imageAlt: 'Avant et après nettoyage et démoussage d’une toiture en tuiles en Seine-et-Marne',
    deliverables: [
      'Brossage et décapage maîtrisé adapté au matériau',
      'Élimination des mousses, algues et lichens',
      'Nettoyage des noues et évacuation des résidus végétaux',
      'Contrôle visuel de l’état des tuiles après nettoyage',
    ],
    idealFor: 'Toitures verdies, ternies ou exposées aux arbres et à l’humidité.',
    estimatedDelay: '1 à 2 jours selon surface',
  },
  {
    id: 'traitement-dalep-hydrofuge',
    index: '04',
    category: 'couverture',
    title: 'Traitement antimousse (Dalep 2100) et hydrofugation',
    shortTitle: 'Dalep 2100 & hydrofuge',
    tagline: 'Traitement antimousse professionnel et protection hydrofuge longue durée.',
    description:
      'Pour prolonger l’effet du démoussage et limiter la porosité des tuiles, Reynier Pro Toit applique un traitement antimousse — notamment Dalep 2100 — suivi d’une hydrofugation protectrice permettant à l’eau de pluie de perler sur la toiture.',
    image: IMAGES.traitementDalep,
    imageAlt: 'Application d’un traitement antimousse Dalep 2100 et hydrofuge sur tuiles',
    deliverables: [
      'Application soignée du traitement antimousse (Dalep 2100)',
      'Action curative et préventive contre la repousse des mousses',
      'Pose d’un hydrofuge protecteur adapté à la couverture',
      'Protection des abords, gouttières et façades',
    ],
    idealFor: 'Prévention durable après démoussage ou tuiles exposées au nord.',
    estimatedDelay: '1 journée selon météo',
  },
  {
    id: 'gouttieres-zinguerie',
    index: '05',
    category: 'couverture',
    title: 'Interventions sur gouttières et zinguerie',
    shortTitle: 'Gouttières & zinguerie',
    tagline: 'Pose, réparation et entretien des gouttières, descentes et éléments de zinguerie.',
    description:
      'Des gouttières et descentes en bon état évitent le ruissellement le long des façades et les infiltrations en pied de mur. Nous intervenons pour la réparation, le remplacement et la pose de zinguerie autour de Crécy-la-Chapelle.',
    image: IMAGES.serviceZinguerie,
    imageAlt: 'Gouttières en zinc et habillage de rive posés proprement sur toiture en tuiles',
    deliverables: [
      'Nettoyage, reprise d’étanchéité et réparation de gouttières',
      'Remplacement ou pose de gouttières zinc, alu ou PVC',
      'Raccordement des descentes d’eaux pluviales',
      'Reprise des rives, bandeaux et éléments de zinguerie',
    ],
    idealFor: 'Gouttières percées, fuites aux raccords, débordements ou rénovation.',
    estimatedDelay: '1 à 2 jours en moyenne',
  },
  {
    id: 'etancheite-toiture-cheminee',
    index: '06',
    category: 'couverture',
    title: 'Étanchéité de toiture et de cheminée',
    shortTitle: 'Étanchéité & cheminée',
    tagline: 'Sécurisation des points singuliers, souches de cheminée, solins et raccords.',
    description:
      'Les jonctions autour des cheminées, fenêtres de toit et toitures plates sont les premières zones exposées aux infiltrations. Nous assurons la vérification et la reprise d’étanchéité de la toiture et des souches de cheminée.',
    image: IMAGES.serviceEtancheite,
    imageAlt: 'Travaux d’étanchéité sur toiture et points singuliers en Seine-et-Marne',
    deliverables: [
      'Contrôle des solins, abergements et raccords de cheminée',
      'Reprise d’étanchéité des fissures et joints vieillissants',
      'Mise en étanchéité des points sensibles et toits plats',
      'Vérification du bon écoulement des eaux pluviales',
    ],
    idealFor: 'Fuite autour d’une cheminée, solin décollé, étanchéité de toit plat.',
    estimatedDelay: 'Sur devis après diagnostic',
  },
];

export const FACADE_SERVICES: ServiceItem[] = [
  {
    id: 'renovation-facades-peinture-crepi',
    index: '01',
    category: 'facade',
    title: 'Rénovation de façades, peinture et crépi',
    shortTitle: 'Façades, peinture & crépi',
    tagline: 'Nettoyage, reprise d’enduit, crépi et mise en peinture extérieure des murs et murets.',
    description:
      'En complément des travaux de toiture, Artisan Reynierprotoit réalise la rénovation de façades, la pose ou reprise de crépi et la peinture extérieure afin de protéger durablement vos murs contre les intempéries et raviver votre habitation.',
    image: IMAGES.facadeChantier,
    imageAlt: 'Rénovation de façade avec enduit, pierre apparente et crépi propre en Seine-et-Marne',
    deliverables: [
      'Nettoyage et préparation complète des supports',
      'Reprise des micro-fissures et défauts d’enduit',
      'Application de peinture extérieure ou de crépi adapté',
      'Protection soignée des menuiseries, sols et abords',
    ],
    idealFor: 'Façades ternies, crépi encrassé, pignons exposés ou murs de clôture.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'travaux-maconnerie-generale',
    index: '02',
    category: 'facade',
    title: 'Travaux de maçonnerie générale',
    shortTitle: 'Maçonnerie générale',
    tagline: 'Interventions de maçonnerie extérieure en complément de votre toiture et façade.',
    description:
      'Les annuaires professionnels référencent également des travaux de maçonnerie générale : reprises ponctuelles sur souches de cheminée, pignons, murets, enduits et aménagements extérieurs autour de votre maison.',
    image: IMAGES.peintureToiture,
    imageAlt: 'Maison individuelle rénovée avec toiture propre, façade et maçonnerie extérieure',
    deliverables: [
      'Reprise de maçonnerie sur cheminée, pignon ou acrotère',
      'Réparation de murets, seuils et enduits extérieurs',
      'Petits travaux de maçonnerie générale liés à l’enveloppe du bâti',
      'Échange direct et devis adapté avant intervention',
    ],
    idealFor: 'Reprise de maçonnerie de cheminée, fissures extérieures, murets et clôtures.',
    estimatedDelay: 'Sur devis après visite',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...ROOFING_SERVICES, ...FACADE_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'couverture' | 'demoussage' | 'zinguerie' | 'facade';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

/**
 * Exemples illustratifs des types d’interventions annoncés par Artisan Reynierprotoit
 * (photos d’illustration génériques en attendant l’ajout des photos officielles de l’artisan).
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'renovation-couverture-crecy',
    title: 'Rénovation de couverture en tuiles',
    city: 'Crécy-la-Chapelle (77)',
    citySlug: 'crecy-la-chapelle',
    category: 'couverture',
    categoryLabel: 'Rénovation',
    summary:
      'Remise en état d’une toiture en tuiles : remplacement des éléments abîmés, reprise du faîtage et vérification des solins et rives.',
    beforeAfterNote: 'Couverture saine et finitions d’étanchéité reprises',
    details: ['Contrôle des tuiles', 'Reprise du faîtage', 'Vérification des solins'],
    image: IMAGES.renovationAvantApres,
    imageAlt: 'Illustration avant et après rénovation de toiture en tuiles à Crécy-la-Chapelle',
  },
  {
    id: 'demoussage-dalep-voulangis',
    title: 'Démoussage & traitement Dalep 2100',
    city: 'Voulangis (77)',
    citySlug: 'voulangis',
    category: 'demoussage',
    categoryLabel: 'Démoussage',
    summary:
      'Nettoyage complet d’un versant envahi par les mousses et application d’un traitement antimousse type Dalep 2100 avec hydrofugation.',
    beforeAfterNote: 'Tuiles débarrassées des mousses et protégées',
    details: ['Nettoyage maîtrisé', 'Traitement Dalep 2100', 'Hydrofugation'],
    image: IMAGES.demoussageAvantApres,
    imageAlt: 'Illustration avant et après nettoyage et démoussage de toiture à Voulangis',
  },
  {
    id: 'gouttieres-zinguerie-meaux',
    title: 'Gouttières et zinguerie',
    city: 'Meaux (77)',
    citySlug: 'meaux',
    category: 'zinguerie',
    categoryLabel: 'Zinguerie',
    summary:
      'Intervention sur gouttières, descentes d’eaux pluviales et habillages de rive pour assurer une évacuation étanche le long de la façade.',
    beforeAfterNote: 'Évacuation pluviale sécurisée et raccords étanches',
    details: ['Gouttières zinc', 'Raccordements étanches', 'Habillage de rives'],
    image: IMAGES.serviceZinguerie,
    imageAlt: 'Illustration d’installation de gouttières zinc et zinguerie vers Meaux',
  },
  {
    id: 'renovation-facade-crepi-coulommiers',
    title: 'Rénovation de façade & crépi',
    city: 'Coulommiers (77)',
    citySlug: 'coulommiers',
    category: 'facade',
    categoryLabel: 'Façade & crépi',
    summary:
      'Nettoyage, reprise d’enduit et application d’un revêtement peinture ou crépi extérieur pour protéger durablement les murs.',
    beforeAfterNote: 'Façade ravivée et protégée contre les intempéries',
    details: ['Préparation du support', 'Peinture ou crépi', 'Finitions propres'],
    image: IMAGES.facadeChantier,
    imageAlt: 'Illustration de rénovation de façade et crépi extérieur vers Coulommiers',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: 'couverture' | 'demoussage' | 'zinguerie' | 'facade';
  categoryLabel: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-maison-tuiles',
    src: IMAGES.heroRoof,
    alt: 'Toiture en tuiles rouges rénovée sur maison briarde en Seine-et-Marne',
    label: 'Toiture en tuiles',
    category: 'couverture',
    categoryLabel: 'Couverture & rénovation',
  },
  {
    id: 'gal-pose-tuiles',
    src: IMAGES.couvertureChantier,
    alt: 'Artisan couvreur posant des tuiles terre cuite sur liteaux en Seine-et-Marne',
    label: 'Pose de tuiles',
    category: 'couverture',
    categoryLabel: 'Rénovation toiture',
  },
  {
    id: 'gal-reparation-fuite',
    src: IMAGES.roofingRepair,
    alt: 'Intervention de réparation de toiture et remplacement de tuiles sur maison',
    label: 'Réparation de toiture',
    category: 'couverture',
    categoryLabel: 'Réparation & fuites',
  },
  {
    id: 'gal-demoussage',
    src: IMAGES.demoussageAvantApres,
    alt: 'Avant et après nettoyage et démoussage de toiture en tuiles',
    label: 'Démoussage avant/après',
    category: 'demoussage',
    categoryLabel: 'Nettoyage & démoussage',
  },
  {
    id: 'gal-traitement-dalep',
    src: IMAGES.traitementDalep,
    alt: 'Application d’un traitement antimousse et hydrofuge sur tuiles terre cuite',
    label: 'Traitement hydrofuge',
    category: 'demoussage',
    categoryLabel: 'Antimousse & hydrofuge',
  },
  {
    id: 'gal-renovation-avant-apres',
    src: IMAGES.renovationAvantApres,
    alt: 'Comparaison avant et après rénovation d’une couverture en tuiles',
    label: 'Rénovation avant/après',
    category: 'couverture',
    categoryLabel: 'Avant / Après',
  },
  {
    id: 'gal-zinguerie',
    src: IMAGES.serviceZinguerie,
    alt: 'Gouttière zinc et descente pluviale neuves sur toiture en tuiles',
    label: 'Zinguerie & gouttière',
    category: 'zinguerie',
    categoryLabel: 'Zinguerie',
  },
  {
    id: 'gal-etancheite',
    src: IMAGES.serviceEtancheite,
    alt: 'Reprise d’étanchéité sur toiture terrasse et raccords',
    label: 'Étanchéité toiture',
    category: 'zinguerie',
    categoryLabel: 'Étanchéité',
  },
  {
    id: 'gal-velux',
    src: IMAGES.poseVelux,
    alt: 'Fenêtres de toit intégrées dans une couverture en tuiles anciennes',
    label: 'Raccords fenêtre de toit',
    category: 'couverture',
    categoryLabel: 'Points singuliers',
  },
  {
    id: 'gal-facade',
    src: IMAGES.facadeChantier,
    alt: 'Façade rénovée associant pierre naturelle et enduit clair',
    label: 'Façade & enduit',
    category: 'facade',
    categoryLabel: 'Façade & crépi',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Contact téléphonique direct',
    description:
      'Appelez le 06 12 80 07 55 ou envoyez votre demande via le formulaire pour présenter votre besoin en toiture, façade ou maçonnerie.',
  },
  {
    number: '02',
    title: 'Déplacement & contrôle de toiture',
    description:
      'Visite sur place depuis Crécy-la-Chapelle (77580) pour inspecter la couverture, la zinguerie, l’étanchéité ou la façade.',
  },
  {
    number: '03',
    title: 'Devis gratuit avant intervention',
    description:
      'Proposition claire détaillant les travaux envisagés, les produits (ex. traitement antimousse Dalep 2100) et les finitions.',
  },
  {
    number: '04',
    title: 'Réalisation soignée & écoute',
    description:
      'Des retours clients qui soulignent le soin, la réactivité, la qualité d’exécution, l’écoute et la disponibilité.',
  },
];

export const VERIFIED_REVIEWS_HIGHLIGHTS = [
  {
    title: 'Note locale : 4,9/5 (12 avis)',
    detail:
      'Note affichée sur la fiche locale consultée. Les commentaires visibles mettent en avant le soin, la réactivité, la qualité d’exécution, l’écoute et la disponibilité.',
  },
  {
    title: 'Note AlloVoisins distincte : 4/5 (1 avis)',
    detail:
      'Par souci de transparence, cette note issue d’AlloVoisins n’est pas fusionnée avec la fiche locale : l’avis précise que le chantier n’a finalement pas été confié à l’artisan.',
  },
  {
    title: 'Présence sur les annuaires locaux',
    detail:
      'Référencé sous Artisan Reynierprotoit / Reynier Pro Toit sur Proxi Artisan, AlloVoisins et Annuaire Artisans France à Crécy-la-Chapelle (77580).',
  },
  {
    title: 'Informations légales à confirmer',
    detail:
      'SIREN 819 947 458 · SIRET 819 947 458 00017 (code NAF 4339Z « autres travaux de finition »). Rattachement, assurance décennale et tarifs à confirmer directement auprès de l’artisan.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Quelles prestations propose Artisan Reynierprotoit (Reynier Pro Toit) ?',
    answer:
      'Les fiches et annuaires consultés mentionnent : travaux de couverture et rénovation de toiture, recherche et réparation de fuites, nettoyage et démoussage, traitement antimousse (notamment Dalep 2100) et hydrofugation, interventions sur gouttières et zinguerie, étanchéité de toiture et de cheminée, rénovation de façades (peinture et crépi) ainsi que travaux de maçonnerie générale.',
  },
  {
    question: 'Où est situé l’artisan et dans quelles communes autour de Crécy-la-Chapelle intervient-il ?',
    answer:
      'L’adresse professionnelle référencée est le 51 bis route de Férolles, 77580 Crécy-la-Chapelle. Ce site cible les communes voisines du Pays Créçois et de la Seine-et-Marne (77) : Voulangis, Villiers-sur-Morin, Bouleurs, Coulommes, Guérard, Quincy-Voisins, Couilly-Pont-aux-Dames, Bailly-Romainvilliers, Serris, Meaux et Coulommiers. Confirmez la disponibilité selon votre commune au 06 12 80 07 55.',
  },
  {
    question: 'Le déplacement, le contrôle de toiture et le devis sont-ils gratuits ?',
    answer:
      'Un contrôle de toiture, un déplacement et un devis gratuits sont annoncés sur les fiches professionnelles consultées. Ces conditions ainsi que les tarifs actualisés doivent être confirmés directement avec l’artisan lors de la prise de contact.',
  },
  {
    question: 'Quels avis clients sont consultables pour Reynier Pro Toit ?',
    answer:
      'La fiche locale consultée affiche une note de 4,9/5 pour 12 avis, mettant en avant le soin, la réactivité, la qualité d’exécution, l’écoute et la disponibilité. Une fiche AlloVoisins distincte affiche 4/5 pour 1 avis (précisant que le chantier n’a finalement pas été confié à l’artisan). Ces deux notes sont présentées séparément.',
  },
  {
    question: 'Comment contacter Artisan Reynierprotoit pour une fuite ou un devis ?',
    answer:
      'Appelez directement le 06 12 80 07 55 ou remplissez le formulaire de demande de devis en ligne en précisant votre commune (Crécy-la-Chapelle ou alentours) et le type d’intervention souhaitée.',
  },
];
