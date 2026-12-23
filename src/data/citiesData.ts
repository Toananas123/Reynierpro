import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
}

export const CITIES: CitySeoPage[] = [
  {
    slug: 'crecy-la-chapelle',
    route: '/couvreur-crecy-la-chapelle',
    name: 'Crécy-la-Chapelle',
    postalCode: '77580',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: 'Adresse référencée',
    driveTime: 'Sur place',
    seoTitle: 'Couvreur à Crécy-la-Chapelle (77580) | Artisan Reynierprotoit',
    metaDescription:
      'Couvreur à Crécy-la-Chapelle (77580) : rénovation de toiture, recherche et réparation de fuites, démoussage, traitement Dalep 2100, zinguerie, étanchéité et façade. 06 12 80 07 55.',
    h1: 'Couvreur à Crécy-la-Chapelle (77580)',
    targetKeywords: [
      'couvreur Crécy-la-Chapelle',
      'rénovation toiture Crécy-la-Chapelle',
      'démoussage toiture 77580',
      'réparation fuite toiture 77',
    ],
    heroIntro:
      'Référencé au 51 bis route de Férolles à Crécy-la-Chapelle, Artisan Reynierprotoit (Reynier Pro Toit) propose ses travaux de couverture, recherche de fuites, démoussage, zinguerie, étanchéité, rénovation de façade et maçonnerie générale.',
    localContextTitle: 'Un couvreur au cœur de la vallée du Grand Morin à Crécy-la-Chapelle',
    localContextBody:
      'Traversée par le Grand Morin et entourée de zones arborées, Crécy-la-Chapelle expose les toitures en tuiles briardes à l’humidité, aux mousses et aux infiltrations autour des cheminées et gouttières. Un contrôle régulier, un démoussage suivi d’un traitement antimousse (notamment Dalep 2100) et une hydrofugation prolongent durablement la couverture.',
    housingTypes: 'Maisons briardes anciennes, demeures de bords de Morin, pavillons et dépendances.',
    neighborhoods: ['La Chapelle-sur-Crécy', 'Férolles', 'Montaudier', 'Serbonne', 'Libernon', 'Centre historique'],
    priorityServices: [
      {
        title: 'Couverture et rénovation de toiture',
        detail: 'Remplacement de tuiles endommagées, contrôle de toiture et rénovation partielle ou complète.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche et réparation de fuites',
        detail: 'Localisation des infiltrations, reprise de solins, faîtages et raccords de cheminée.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage & traitement Dalep 2100',
        detail: 'Nettoyage maîtrisé des tuiles, traitement antimousse et protection hydrofuge.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Gouttières, zinguerie & façades',
        detail: 'Entretien et pose de gouttières, reprise d’étanchéité, peinture et crépi de façade.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation de couverture en tuiles à Crécy-la-Chapelle',
      description:
        'Illustration de rénovation complète de versant en tuiles avec contrôle du support, faîtage et points d’étanchéité.',
      image: IMAGES.renovationAvantApres,
      imageAlt: 'Rénovation avant et après de toiture en tuiles à Crécy-la-Chapelle (77580)',
    },
    faqs: [
      {
        question: 'Où est référencé Artisan Reynierprotoit à Crécy-la-Chapelle ?',
        answer:
          'L’adresse professionnelle référencée sur les fiches consultées est le 51 bis route de Férolles, 77580 Crécy-la-Chapelle.',
      },
      {
        question: 'Quels travaux de toiture réalisez-vous à Crécy-la-Chapelle ?',
        answer:
          'Travaux de couverture et rénovation de toiture, recherche et réparation de fuites, nettoyage et démoussage, traitement antimousse (Dalep 2100) et hydrofugation, gouttières et zinguerie, étanchéité de toiture et de cheminée.',
      },
      {
        question: 'Comment demander un devis gratuit ?',
        answer:
          'Appelez directement le 06 12 80 07 55 ou utilisez le formulaire en ligne pour convenir d’un contrôle de toiture et confirmer les conditions.',
      },
    ],
    nearbySlugs: ['voulangis', 'villiers-sur-morin', 'bouleurs', 'coulommes'],
    mapPos: { x: 265, y: 215 },
  },
  {
    slug: 'voulangis',
    route: '/couvreur-voulangis',
    name: 'Voulangis',
    postalCode: '77580',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '2 km de Crécy-la-Chapelle',
    driveTime: '4 min',
    seoTitle: 'Couvreur à Voulangis (77580) | Reynier Pro Toit',
    metaDescription:
      'Artisan couvreur à Voulangis (77580) : démoussage toiture, traitement Dalep 2100, réparation de fuites, couverture, zinguerie et façade. 06 12 80 07 55.',
    h1: 'Couvreur à Voulangis (77580)',
    targetKeywords: ['couvreur Voulangis', 'démoussage toiture Voulangis', 'réparation fuite 77580'],
    heroIntro:
      'Commune voisine immédiate de Crécy-la-Chapelle, Voulangis bénéficie d’une proximité directe pour vos travaux de couverture, démoussage avec traitement Dalep 2100, recherche de fuites et entretien de zinguerie.',
    localContextTitle: 'Protection des toitures exposées aux bois et coteaux de Voulangis',
    localContextBody:
      'Entre le bourg, Saint-Martin et les coteaux boisés bordant la vallée du Grand Morin, les maisons individuelles de Voulangis sont particulièrement sujettes aux dépôts de mousses et de lichens. Un démoussage soigné suivi d’une hydrofugation aide à préserver l’étanchéité des tuiles.',
    housingTypes: 'Pavillons résidentiels, maisons de village en pierre et propriétés arborées.',
    neighborhoods: ['Le Bourg', 'Saint-Martin', 'Le Haut de Voulangis', 'Vallée du Morin', 'La Cave'],
    priorityServices: [
      {
        title: 'Nettoyage et démoussage de toiture',
        detail: 'Élimination des mousses et lichens sur tuiles mécaniques ou plates.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Traitement Dalep 2100 & hydrofugation',
        detail: 'Protection antimousse durable et limitation de la porosité des tuiles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche et réparation de fuites',
        detail: 'Remplacement de tuiles cassées et reprise d’étanchéité autour des cheminées.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Gouttières et rénovation de façade',
        detail: 'Réparation de gouttières, crépi et peinture extérieure des murs.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Démoussage & traitement antimousse vers Voulangis',
      description:
        'Illustration avant et après nettoyage de toiture en tuiles avec traitement antimousse type Dalep 2100 et hydrofuge.',
      image: IMAGES.demoussageAvantApres,
      imageAlt: 'Avant et après démoussage de toiture à Voulangis (77580)',
    },
    faqs: [
      {
        question: 'Utilisez-vous un traitement antimousse professionnel à Voulangis ?',
        answer:
          'Oui, les fiches consultées mentionnent l’utilisation de traitement antimousse, notamment Dalep 2100, associé à une hydrofugation.',
      },
      {
        question: 'Voulangis est-elle proche de votre adresse ?',
        answer:
          'Oui, Voulangis se situe à environ 2 km de Crécy-la-Chapelle (51 bis route de Férolles). Appelez le 06 12 80 07 55 pour confirmer un rendez-vous.',
      },
      {
        question: 'Faites-vous aussi les façades et crépis ?',
        answer:
          'Oui, la rénovation de façades, la peinture extérieure et le crépi font partie des prestations annoncées.',
      },
    ],
    nearbySlugs: ['crecy-la-chapelle', 'villiers-sur-morin', 'guerard', 'bailly-romainvilliers'],
    mapPos: { x: 295, y: 268 },
  },
  {
    slug: 'villiers-sur-morin',
    route: '/couvreur-villiers-sur-morin',
    name: 'Villiers-sur-Morin',
    postalCode: '77580',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '3 km de Crécy-la-Chapelle',
    driveTime: '5 min',
    seoTitle: 'Couvreur à Villiers-sur-Morin (77580) | Reynier Pro Toit',
    metaDescription:
      'Couvreur à Villiers-sur-Morin (77580) : réparation de toiture, fuites, zinguerie, démoussage, étanchéité cheminée et crépi. Devis gratuit : 06 12 80 07 55.',
    h1: 'Couvreur à Villiers-sur-Morin (77580)',
    targetKeywords: ['couvreur Villiers-sur-Morin', 'réparation toiture 77580', 'étanchéité cheminée Villiers-sur-Morin'],
    heroIntro:
      'À seulement quelques minutes de Crécy-la-Chapelle, Artisan Reynierprotoit intervient sur demande à Villiers-sur-Morin pour la couverture, la réparation de fuites, le démoussage, les gouttières et la rénovation de façades.',
    localContextTitle: 'Entretenir les toitures et souches de cheminée de Villiers-sur-Morin',
    localContextBody:
      'Le village de Villiers-sur-Morin réunit maisons anciennes en pierre, longères et pavillons récents en bordure de rivière. Les écarts d’humidité favorisent le verdissement des versants nord et l’usure des solins de cheminée.',
    housingTypes: 'Maisons anciennes briardes, pavillons familiaux et habitations avec dépendances.',
    neighborhoods: ['Centre-bourg', 'La Garenne', 'Bords du Grand Morin', 'Route de Crécy', 'Dhuys'],
    priorityServices: [
      {
        title: 'Étanchéité de toiture et de cheminée',
        detail: 'Reprise des solins, abergements et raccords autour des conduits et fenêtres de toit.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Couverture et réparation de tuiles',
        detail: 'Remplacement de tuiles endommagées, faîtages et travaux de rénovation.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, démoussage & Dalep 2100',
        detail: 'Assainissement des versants moussus et protection hydrofuge.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Maçonnerie générale et façade',
        detail: 'Reprise d’enduit, peinture extérieure, crépi et petits travaux de maçonnerie.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Étanchéité et reprise de toiture vers Villiers-sur-Morin',
      description:
        'Contrôle des points sensibles, solins et tuiles pour prévenir les infiltrations dans la vallée du Grand Morin.',
      image: IMAGES.couvertureChantier,
      imageAlt: 'Intervention de couverture et pose de tuiles à Villiers-sur-Morin',
    },
    faqs: [
      {
        question: 'Intervenez-vous pour une fuite autour de la cheminée ?',
        answer:
          'Oui, l’étanchéité de toiture et de cheminée ainsi que la recherche de fuites figurent parmi les prestations annoncées.',
      },
      {
        question: 'Comment prendre contact rapidement depuis Villiers-sur-Morin ?',
        answer:
          'Appelez le 06 12 80 07 55 ou remplissez le formulaire de devis en sélectionnant Villiers-sur-Morin.',
      },
      {
        question: 'Le contrôle de toiture est-il gratuit ?',
        answer:
          'Un contrôle de toiture, un déplacement et un devis gratuits sont annoncés sur les fiches consultées — à confirmer lors de votre appel.',
      },
    ],
    nearbySlugs: ['crecy-la-chapelle', 'voulangis', 'couilly-pont-aux-dames', 'bailly-romainvilliers'],
    mapPos: { x: 192, y: 245 },
  },
  {
    slug: 'bouleurs',
    route: '/couvreur-bouleurs',
    name: 'Bouleurs',
    postalCode: '77580',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '4 km de Crécy-la-Chapelle',
    driveTime: '6 min',
    seoTitle: 'Couvreur à Bouleurs (77580) | Reynier Pro Toit',
    metaDescription:
      'Artisan couvreur à Bouleurs (77580) : couverture, rénovation toiture, démoussage, gouttières, zinguerie et maçonnerie. 06 12 80 07 55.',
    h1: 'Couvreur à Bouleurs (77580)',
    targetKeywords: ['couvreur Bouleurs', 'rénovation toiture Bouleurs', 'zinguerie 77580'],
    heroIntro:
      'Située juste au nord de Crécy-la-Chapelle, Bouleurs fait partie du secteur proche desservi sur confirmation pour tous travaux de toiture, démoussage, zinguerie, étanchéité et façade.',
    localContextTitle: 'Couverture et zinguerie pour les habitations du plateau de Bouleurs',
    localContextBody:
      'Exposées aux vents d’ouest sur le plateau briard, les toitures de Bouleurs demandent une surveillance régulière des tuiles de rive, des faîtages et de la fixation des gouttières. Une reprise rapide évite les infiltrations en cas d’orage.',
    housingTypes: 'Pavillons de village, maisons anciennes et corps de ferme rénovés.',
    neighborhoods: ['Centre-village', 'La Haute Maison', 'Sarcy', 'Rue de Meaux', 'Secteur Férolles'],
    priorityServices: [
      {
        title: 'Réparation de toiture et fuites',
        detail: 'Remplacement des tuiles déplacées par le vent et reprise des rives et faîtages.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Gouttières et zinguerie',
        detail: 'Entretien, réparation et pose de gouttières et descentes pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage & hydrofugation',
        detail: 'Nettoyage complet des tuiles et traitement antimousse Dalep 2100.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Façades, crépi & maçonnerie',
        detail: 'Rénovation des pignons, peinture extérieure et maçonnerie générale.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Réparation de couverture en tuiles vers Bouleurs',
      description:
        'Reprise des tuiles endommagées et vérification de la bonne évacuation des eaux pluviales.',
      image: IMAGES.roofingRepair,
      imageAlt: 'Réparation de toiture en tuiles sur maison individuelle vers Bouleurs',
    },
    faqs: [
      {
        question: 'Intervenez-vous pour remplacer des tuiles déplacées après un coup de vent ?',
        answer:
          'Oui, la recherche et réparation de fuites ainsi que le remplacement de tuiles font partie des interventions proposées.',
      },
      {
        question: 'Quelle est la distance entre Crécy-la-Chapelle et Bouleurs ?',
        answer:
          'Bouleurs est à environ 4 km de Crécy-la-Chapelle (environ 6 minutes en voiture).',
      },
      {
        question: 'Peut-on combiner démoussage et rénovation de façade ?',
        answer:
          'Oui, nous proposons à la fois l’entretien de toiture et la rénovation de façades (peinture et crépi).',
      },
    ],
    nearbySlugs: ['crecy-la-chapelle', 'quincy-voisins', 'coulommes', 'couilly-pont-aux-dames'],
    mapPos: { x: 195, y: 158 },
  },
  {
    slug: 'coulommes',
    route: '/couvreur-coulommes',
    name: 'Coulommes',
    postalCode: '77580',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '4 km de Crécy-la-Chapelle',
    driveTime: '7 min',
    seoTitle: 'Couvreur à Coulommes (77580) | Artisan Reynierprotoit',
    metaDescription:
      'Couvreur à Coulommes (77580) : rénovation de toiture, démoussage, traitement Dalep 2100, zinguerie, étanchéité et façade. 06 12 80 07 55.',
    h1: 'Couvreur à Coulommes (77580)',
    targetKeywords: ['couvreur Coulommes', 'démoussage toiture Coulommes', 'toiture 77580'],
    heroIntro:
      'Proche de Crécy-la-Chapelle sur le secteur 77580, Coulommes est une commune de proximité pour les interventions d’Artisan Reynierprotoit en couverture, réparation de fuites, démoussage et zinguerie.',
    localContextTitle: 'Un suivi régulier des couvertures et façades à Coulommes',
    localContextBody:
      'Le village de Coulommes mêle habitations briardes traditionnelles et maisons individuelles entourées de jardins. Un entretien préventif des tuiles, des gouttières et du crépi préserve la valeur et l’étanchéité de votre bien.',
    housingTypes: 'Maisons briardes, pavillons individuels et dépendances rurales.',
    neighborhoods: ['Centre-village', 'La Croix', 'Route de Crécy', 'Chemin de Vaucourtois', 'Lotissements'],
    priorityServices: [
      {
        title: 'Travaux de couverture et rénovation',
        detail: 'Réfection partielle ou complète des versants en tuiles et finitions de faîtage.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, démoussage & hydrofuge',
        detail: 'Traitement antimousse Dalep 2100 et hydrofugation protectrice.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Étanchéité de toiture et cheminée',
        detail: 'Contrôle et reprise des solins, joints et points sensibles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Rénovation de façade et crépi',
        detail: 'Nettoyage, enduit, crépi et mise en peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Traitement antimousse et hydrofuge vers Coulommes',
      description:
        'Application soignée d’un traitement protecteur après nettoyage des tuiles en terre cuite.',
      image: IMAGES.traitementDalep,
      imageAlt: 'Traitement hydrofuge et antimousse sur tuiles vers Coulommes',
    },
    faqs: [
      {
        question: 'Coulommes partage-t-elle le même code postal que Crécy-la-Chapelle ?',
        answer:
          'Oui, Coulommes se situe sur le secteur 77580 à environ 4 km de Crécy-la-Chapelle.',
      },
      {
        question: 'Comment obtenir une estimation pour un démoussage à Coulommes ?',
        answer:
          'Appelez le 06 12 80 07 55 pour planifier une visite et recevoir un devis gratuit adapté à la surface de votre toit.',
      },
      {
        question: 'Proposez-vous aussi la maçonnerie extérieure ?',
        answer:
          'Oui, des travaux de maçonnerie générale sont également référencés sur les annuaires professionnels.',
      },
    ],
    nearbySlugs: ['crecy-la-chapelle', 'bouleurs', 'guerard', 'meaux'],
    mapPos: { x: 342, y: 162 },
  },
  {
    slug: 'guerard',
    route: '/couvreur-guerard',
    name: 'Guérard',
    postalCode: '77580',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '6 km de Crécy-la-Chapelle',
    driveTime: '9 min',
    seoTitle: 'Couvreur à Guérard (77580) | Reynier Pro Toit',
    metaDescription:
      'Couvreur à Guérard (77580) : réparation de toiture, recherche de fuites, démoussage, gouttières, étanchéité et façade. 06 12 80 07 55.',
    h1: 'Couvreur à Guérard (77580)',
    targetKeywords: ['couvreur Guérard', 'démoussage Guérard', 'réparation toiture 77580'],
    heroIntro:
      'Implanté dans le même secteur 77580 à Crécy-la-Chapelle, Artisan Reynierprotoit répond à vos demandes de couverture, recherche de fuites, démoussage, zinguerie et rénovation de façade à Guérard.',
    localContextTitle: 'Entretenir les toitures des hameaux et du bourg de Guérard',
    localContextBody:
      'Avec ses hameaux dispersés dans un cadre verdoyant et humide, Guérard concentre de nombreuses toitures en tuiles anciennes et pavillons exposés aux mousses. L’entretien des gouttières et des souches de cheminée est essentiel avant l’hiver.',
    housingTypes: 'Maisons de village, longères briardes, pavillons sur grands terrains arborés.',
    neighborhoods: ['Le Bourg', 'Champabon', 'La Maison Blanche', 'Courtry', 'Vallée du Morin'],
    priorityServices: [
      {
        title: 'Recherche et réparation de fuites',
        detail: 'Diagnostic ciblé des infiltrations et remise en état rapide des tuiles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage & traitement antimousse',
        detail: 'Nettoyage soigné, traitement type Dalep 2100 et hydrofugation.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Gouttières et zinguerie',
        detail: 'Réparation, nettoyage et remplacement des gouttières et descentes.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Façades, peinture et crépi',
        detail: 'Protection extérieure des murs exposés à l’humidité et aux mousses.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation de maison briarde vers Guérard',
      description:
        'Travaux de couverture et mise au propre extérieure pour préserver durablement l’habitation.',
      image: IMAGES.heroRoof,
      imageAlt: 'Maison individuelle avec toiture en tuiles rénovée vers Guérard',
    },
    faqs: [
      {
        question: 'Intervenez-vous dans les hameaux de Guérard ?',
        answer:
          'Oui, appelez le 06 12 80 07 55 afin de confirmer le déplacement jusqu’à votre adresse.',
      },
      {
        question: 'Réalisez-vous le nettoyage des gouttières ?',
        answer:
          'Oui, les interventions sur gouttières et zinguerie font partie des prestations annoncées.',
      },
      {
        question: 'Quels avis locaux sont visibles pour Reynier Pro Toit ?',
        answer:
          'La fiche locale consultée affiche 4,9/5 pour 12 avis soulignant le soin, la réactivité et la qualité d’exécution.',
      },
    ],
    nearbySlugs: ['crecy-la-chapelle', 'voulangis', 'coulommes', 'coulommiers'],
    mapPos: { x: 382, y: 255 },
  },
  {
    slug: 'quincy-voisins',
    route: '/couvreur-quincy-voisins',
    name: 'Quincy-Voisins',
    postalCode: '77860',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '6 km de Crécy-la-Chapelle',
    driveTime: '10 min',
    seoTitle: 'Couvreur à Quincy-Voisins (77860) | Artisan Reynierprotoit',
    metaDescription:
      'Couvreur à Quincy-Voisins (77860) : rénovation et réparation de toiture, fuites, démoussage, zinguerie, façade et maçonnerie. 06 12 80 07 55.',
    h1: 'Couvreur à Quincy-Voisins (77860)',
    targetKeywords: ['couvreur Quincy-Voisins', 'rénovation toiture 77860', 'démoussage Quincy-Voisins'],
    heroIntro:
      'À 10 minutes de Crécy-la-Chapelle, Quincy-Voisins est une commune voisine idéale pour solliciter Reynier Pro Toit pour l’entretien, la réparation ou la rénovation de votre toiture et de votre façade.',
    localContextTitle: 'Un couvreur proche pour les quartiers pavillonnaires de Quincy-Voisins',
    localContextBody:
      'Commune résidentielle entre Crécy-la-Chapelle et Meaux, Quincy-Voisins regroupe de nombreux pavillons des années 70 à aujourd’hui dont les toitures et gouttières gagnent à être contrôlées et traitées régulièrement contre les mousses.',
    housingTypes: 'Pavillons familiaux, maisons de ville et habitations anciennes des hameaux.',
    neighborhoods: ['Centre-ville', 'Ségy', 'Moulin à Vent', 'Joncheroy', 'Les Érables'],
    priorityServices: [
      {
        title: 'Couverture et rénovation de toiture',
        detail: 'Remplacement de tuiles vieillissantes, réfection de faîtage et rives.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage & hydrofugation',
        detail: 'Traitement antimousse (Dalep 2100) et protection longue durée.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche de fuites et étanchéité',
        detail: 'Intervention rapide sur infiltrations, solins et cheminées.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Peinture de façade et crépi',
        detail: 'Rénovation complète des façades, murets et enduits extérieurs.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation peinture toiture & crépi vers Quincy-Voisins',
      description:
        'Illustration de maison individuelle remise en valeur grâce à une toiture propre et une façade ravivée.',
      image: IMAGES.peintureToiture,
      imageAlt: 'Maison rénovée avec toiture propre et façade enduite vers Quincy-Voisins',
    },
    faqs: [
      {
        question: 'Quincy-Voisins est-elle dans votre zone de proximité ?',
        answer:
          'Oui, Quincy-Voisins se situe à environ 6 km de Crécy-la-Chapelle.',
      },
      {
        question: 'Faites-vous le traitement hydrofuge sur toiture pavillonnaire ?',
        answer:
          'Oui, l’application d’un traitement antimousse (notamment Dalep 2100) et d’une hydrofugation fait partie des prestations annoncées.',
      },
      {
        question: 'Comment vous appeler pour un devis ?',
        answer:
          'Composez directement le 06 12 80 07 55 pour échanger sur votre projet.',
      },
    ],
    nearbySlugs: ['bouleurs', 'couilly-pont-aux-dames', 'crecy-la-chapelle', 'meaux'],
    mapPos: { x: 138, y: 120 },
  },
  {
    slug: 'couilly-pont-aux-dames',
    route: '/couvreur-couilly-pont-aux-dames',
    name: 'Couilly-Pont-aux-Dames',
    postalCode: '77860',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '6 km de Crécy-la-Chapelle',
    driveTime: '10 min',
    seoTitle: 'Couvreur à Couilly-Pont-aux-Dames (77860) | Reynier Pro Toit',
    metaDescription:
      'Couvreur à Couilly-Pont-aux-Dames (77860) : couverture, réparation de fuites, démoussage, zinguerie, étanchéité et façade. 06 12 80 07 55.',
    h1: 'Couvreur à Couilly-Pont-aux-Dames (77860)',
    targetKeywords: [
      'couvreur Couilly-Pont-aux-Dames',
      'réparation toiture 77860',
      'zinguerie Couilly-Pont-aux-Dames',
    ],
    heroIntro:
      'En bordure du Grand Morin à quelques kilomètres de Crécy-la-Chapelle, Couilly-Pont-aux-Dames bénéficie d’une proximité directe avec Artisan Reynierprotoit pour vos travaux de couverture, zinguerie et façade.',
    localContextTitle: 'Couverture et étanchéité adaptées aux bords de rivière',
    localContextBody:
      'L’humidité matinale du Grand Morin sollicite les couvertures en tuiles et favorise la formation de dépôts verts. La vérification des gouttières, descentes et raccords d’étanchéité permet d’éviter les infiltrations durables.',
    housingTypes: 'Maisons de caractère, pavillons résidentiels et habitations anciennes.',
    neighborhoods: ['Centre-village', 'Pont-aux-Dames', 'Bords du Morin', 'La Briqueterie', 'Les Côteaux'],
    priorityServices: [
      {
        title: 'Gouttières et zinguerie',
        detail: 'Pose, réparation et étanchéité des gouttières et descentes pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage et traitement Dalep 2100',
        detail: 'Nettoyage soigné des tuiles et application d’hydrofuge protecteur.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche de fuites et étanchéité',
        detail: 'Contrôle des solins, cheminées et points sensibles de la toiture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Façades et maçonnerie générale',
        detail: 'Peinture extérieure, crépi et reprises de maçonnerie.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Zinguerie et gouttières vers Couilly-Pont-aux-Dames',
      description:
        'Illustration de gouttières zinc et habillage de rive pour une évacuation optimale des eaux pluviales.',
      image: IMAGES.serviceZinguerie,
      imageAlt: 'Gouttière zinc et zinguerie neuves vers Couilly-Pont-aux-Dames',
    },
    faqs: [
      {
        question: 'Remplacez-vous les gouttières défectueuses à Couilly-Pont-aux-Dames ?',
        answer:
          'Oui, les interventions sur gouttières et zinguerie font partie des prestations principales annoncées.',
      },
      {
        question: 'Intervenez-vous pour un contrôle préventif avant l’hiver ?',
        answer:
          'Oui, un contrôle de toiture gratuit est annoncé sur les fiches consultées — à confirmer au 06 12 80 07 55.',
      },
      {
        question: 'Couvrez-vous aussi Villiers-sur-Morin et Quincy-Voisins ?',
        answer:
          'Oui, l’ensemble des communes voisines autour de Crécy-la-Chapelle sont ciblées sur confirmation téléphonique.',
      },
    ],
    nearbySlugs: ['villiers-sur-morin', 'quincy-voisins', 'bailly-romainvilliers', 'bouleurs'],
    mapPos: { x: 108, y: 205 },
  },
  {
    slug: 'bailly-romainvilliers',
    route: '/couvreur-bailly-romainvilliers',
    name: 'Bailly-Romainvilliers',
    postalCode: '77700',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '8 km de Crécy-la-Chapelle',
    driveTime: '12 min',
    seoTitle: 'Couvreur à Bailly-Romainvilliers (77700) | Reynier Pro Toit',
    metaDescription:
      'Couvreur à Bailly-Romainvilliers (77700) : réparation de toiture, démoussage, étanchéité, gouttières, Velux, façade et crépi. 06 12 80 07 55.',
    h1: 'Couvreur à Bailly-Romainvilliers (77700)',
    targetKeywords: [
      'couvreur Bailly-Romainvilliers',
      'démoussage Bailly-Romainvilliers',
      'réparation toiture 77700',
    ],
    heroIntro:
      'À l’est du Val d’Europe et à environ 8 km de Crécy-la-Chapelle, Bailly-Romainvilliers est une commune voisine pour vos travaux de couverture, recherche de fuites, démoussage, zinguerie et rénovation de façades.',
    localContextTitle: 'Entretien des toitures modernes et traditionnelles à Bailly-Romainvilliers',
    localContextBody:
      'Entre le vieux village et les quartiers résidentiels récents, Bailly-Romainvilliers combine maisons en tuiles classiques et raccords de fenêtres de toit ou toitures-terrasses nécessitant une surveillance d’étanchéité régulière.',
    housingTypes: 'Pavillons modernes, maisons de village et extensions résidentielles.',
    neighborhoods: ['Vieux Bourg', 'Les Deux Golfs', 'Les Alouettes', 'La Ferme des Cotté', 'Centre-ville'],
    priorityServices: [
      {
        title: 'Étanchéité et raccords de toiture',
        detail: 'Vérification des solins, fenêtres de toit, cheminées et points sensibles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, démoussage & hydrofuge',
        detail: 'Traitement antimousse (Dalep 2100) et entretien préventif des tuiles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Réparation de toiture et fuites',
        detail: 'Remplacement de tuiles abîmées et sécurisation contre les infiltrations.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Rénovation de façade et peinture',
        detail: 'Mise au propre des façades, crépis et murs extérieurs.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Contrôle d’étanchéité et raccords de fenêtre de toit',
      description:
        'Illustration de vérification des joints, solins et tuiles périphériques autour des fenêtres de toit.',
      image: IMAGES.poseVelux,
      imageAlt: 'Fenêtres de toit et raccords d’étanchéité sur tuiles vers Bailly-Romainvilliers',
    },
    faqs: [
      {
        question: 'Intervenez-vous dans le secteur du Val d’Europe (77700) ?',
        answer:
          'Oui, Bailly-Romainvilliers et Serris sont situées à proximité de Crécy-la-Chapelle. Appelez le 06 12 80 07 55 pour confirmer le créneau.',
      },
      {
        question: 'Faites-vous le ravalement ou la peinture de crépi à Bailly-Romainvilliers ?',
        answer:
          'Oui, la rénovation de façades, la peinture extérieure et le crépi font partie des prestations annoncées.',
      },
      {
        question: 'Comment demander un devis ?',
        answer:
          'Utilisez le formulaire ci-dessous ou appelez directement le 06 12 80 07 55.',
      },
    ],
    nearbySlugs: ['serris', 'couilly-pont-aux-dames', 'villiers-sur-morin', 'crecy-la-chapelle'],
    mapPos: { x: 112, y: 295 },
  },
  {
    slug: 'serris',
    route: '/couvreur-serris',
    name: 'Serris',
    postalCode: '77700',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '11 km de Crécy-la-Chapelle',
    driveTime: '15 min',
    seoTitle: 'Couvreur à Serris (77700) | Artisan Reynierprotoit',
    metaDescription:
      'Couvreur à Serris (77700) : recherche de fuites, réparation de toiture, démoussage, étanchéité, zinguerie et façade. Devis gratuit : 06 12 80 07 55.',
    h1: 'Couvreur à Serris (77700)',
    targetKeywords: ['couvreur Serris', 'réparation fuite toiture Serris', 'étanchéité 77700'],
    heroIntro:
      'Proche de Crécy-la-Chapelle via la D934/A4, Serris fait partie du bassin de proximité couvert sur demande pour les réparations de toiture, l’étanchéité, le démoussage et les travaux de façade.',
    localContextTitle: 'Réactivité pour les toitures en tuiles et toits plats à Serris',
    localContextBody:
      'Les habitations de Serris Bourg et des quartiers récents présentent aussi bien des couvertures en tuiles que des extensions à toit plat ou terrasses. Un suivi régulier de l’étanchéité et des évacuations d’eau évite tout dégât des eaux.',
    housingTypes: 'Pavillons récents, maisons de ville, extensions à toit plat et bourg ancien.',
    neighborhoods: ['Serris Bourg', 'Centre Urbain', 'Val d’Europe', 'Les Marmousets', 'Le Parc'],
    priorityServices: [
      {
        title: 'Étanchéité de toiture et points sensibles',
        detail: 'Diagnostic et reprise d’étanchéité sur toitures plates, souches et raccords.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche et réparation de fuites',
        detail: 'Localisation précise des infiltrations et remise en état durable.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage & traitement hydrofuge',
        detail: 'Nettoyage soigné des tuiles et application de traitement antimousse.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Rénovation de façades & maçonnerie',
        detail: 'Peinture extérieure, crépi et reprises de maçonnerie.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Travaux d’étanchéité vers Serris (77700)',
      description:
        'Illustration de contrôle et reprise d’étanchéité sur toiture plate et raccords d’évacuation.',
      image: IMAGES.serviceEtancheite,
      imageAlt: 'Reprise d’étanchéité sur toiture plate vers Serris (77700)',
    },
    faqs: [
      {
        question: 'Confirmez-vous les déplacements à Serris ?',
        answer:
          'Oui, Serris est à environ 11 km de Crécy-la-Chapelle. Appelez le 06 12 80 07 55 pour convenir d’un passage.',
      },
      {
        question: 'Intervenez-vous pour l’étanchéité de toiture et de cheminée ?',
        answer:
          'Oui, l’étanchéité de toiture et de cheminée figure parmi les prestations annoncées.',
      },
      {
        question: 'Quels éléments prévoir pour demander un devis ?',
        answer:
          'Précisez votre adresse à Serris, le type de toiture et la nature du problème via le formulaire ou par téléphone.',
      },
    ],
    nearbySlugs: ['bailly-romainvilliers', 'couilly-pont-aux-dames', 'villiers-sur-morin', 'crecy-la-chapelle'],
    mapPos: { x: 78, y: 342 },
  },
  {
    slug: 'meaux',
    route: '/couvreur-meaux',
    name: 'Meaux',
    postalCode: '77100',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '13 km de Crécy-la-Chapelle',
    driveTime: '18 min',
    seoTitle: 'Couvreur à Meaux (77100) | Artisan Reynierprotoit',
    metaDescription:
      'Couvreur à Meaux (77100) : rénovation de toiture, recherche de fuites, démoussage Dalep 2100, zinguerie, étanchéité et façade. 06 12 80 07 55.',
    h1: 'Couvreur à Meaux (77100)',
    targetKeywords: ['couvreur Meaux', 'démoussage toiture Meaux', 'rénovation toiture 77100'],
    heroIntro:
      'À 13 km au nord de Crécy-la-Chapelle, Meaux représente l’un des principaux pôles voisins pour les travaux de couverture, recherche de fuites, démoussage, gouttières, étanchéité et rénovation de façade.',
    localContextTitle: 'Couverture, zinguerie et démoussage dans le pays meldois',
    localContextBody:
      'En bord de Marne, les maisons de ville et pavillons de Meaux connaissent une humidité propice aux mousses et à l’encrassement des gouttières. Une intervention soignée permet de sécuriser les versants et les raccordements en zinc.',
    housingTypes: 'Maisons de ville anciennes, pavillons individuels et bâtisses briardes.',
    neighborhoods: ['Centre-ville', 'Saint-Nicolas', 'Beauval', 'Bords de Marne', 'Dunant'],
    priorityServices: [
      {
        title: 'Couverture et rénovation de toiture',
        detail: 'Remplacement de tuiles, contrôle complet et réfection de faîtage et rives.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Gouttières et zinguerie',
        detail: 'Réparation, entretien et pose de gouttières et descentes pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, démoussage & Dalep 2100',
        detail: 'Traitement antimousse professionnel et hydrofugation.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Rénovation de façades & maçonnerie',
        detail: 'Peinture extérieure, crépi et travaux de maçonnerie générale.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Gouttières et couverture en tuiles vers Meaux (77)',
      description:
        'Illustration de zinguerie propre et raccordements pluviaux étanches sur couverture en tuiles.',
      image: IMAGES.serviceZinguerie,
      imageAlt: 'Gouttières en zinc et zinguerie vers Meaux (77100)',
    },
    faqs: [
      {
        question: 'Intervenez-vous à Meaux depuis Crécy-la-Chapelle ?',
        answer:
          'Oui, Meaux se trouve à environ 13 km (18 minutes) de Crécy-la-Chapelle. Confirmez la disponibilité au 06 12 80 07 55.',
      },
      {
        question: 'Quels types de travaux réalisez-vous à Meaux ?',
        answer:
          'Couverture, rénovation, recherche de fuites, démoussage, traitement Dalep 2100, zinguerie, étanchéité de toiture et cheminée, façade et maçonnerie.',
      },
      {
        question: 'Où consulter des avis clients ?',
        answer:
          'La fiche locale consultée affiche 4,9/5 pour 12 avis soulignant la réactivité et la qualité d’exécution.',
      },
    ],
    nearbySlugs: ['quincy-voisins', 'bouleurs', 'coulommes', 'crecy-la-chapelle'],
    mapPos: { x: 278, y: 72 },
  },
  {
    slug: 'coulommiers',
    route: '/couvreur-coulommiers',
    name: 'Coulommiers',
    postalCode: '77120',
    department: 'Seine-et-Marne (77)',
    distanceFromBase: '14 km de Crécy-la-Chapelle',
    driveTime: '20 min',
    seoTitle: 'Couvreur à Coulommiers (77120) | Reynier Pro Toit',
    metaDescription:
      'Couvreur à Coulommiers (77120) : couverture, rénovation, recherche de fuites, démoussage, zinguerie, façade, crépi et maçonnerie. 06 12 80 07 55.',
    h1: 'Couvreur à Coulommiers (77120)',
    targetKeywords: ['couvreur Coulommiers', 'rénovation façade Coulommiers', 'toiture 77120'],
    heroIntro:
      'Plus à l’est dans la vallée du Grand Morin, Coulommiers se situe à environ 14 km de Crécy-la-Chapelle. Artisan Reynierprotoit étudie vos demandes de couverture, démoussage, étanchéité, façade et maçonnerie.',
    localContextTitle: 'Couverture et rénovation de façades dans le secteur de Coulommiers',
    localContextBody:
      'Les maisons briardes et pavillons de Coulommiers associent souvent toitures en tuiles plates ou mécaniques et façades enduites ou en pierre. Entretenir à la fois la couverture et le crépi garantit une protection durable contre les intempéries.',
    housingTypes: 'Maisons briardes, demeures anciennes de centre-ville et pavillons résidentiels.',
    neighborhoods: ['Centre-ville', 'Les Capucins', 'La Sucrerie', 'Bords du Grand Morin', 'Route de Crécy'],
    priorityServices: [
      {
        title: 'Rénovation de façades, peinture et crépi',
        detail: 'Nettoyage, reprise d’enduit, application de crépi ou peinture extérieure.',
        targetRoute: '/travaux-facade',
      },
      {
        title: 'Couverture et rénovation de toiture',
        detail: 'Remplacement de tuiles, faîtage et travaux complets ou partiels.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche de fuites et étanchéité',
        detail: 'Contrôle des solins, cheminées et évacuations d’eaux pluviales.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Travaux de maçonnerie générale',
        detail: 'Petits travaux extérieurs, souches de cheminée, murets et reprises.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation de façade et toiture vers Coulommiers (77)',
      description:
        'Illustration de rénovation complète de façade associant pierre naturelle et enduit propre sous toiture saine.',
      image: IMAGES.facadeChantier,
      imageAlt: 'Façade rénovée en pierre et crépi vers Coulommiers (77120)',
    },
    faqs: [
      {
        question: 'Vous déplacez-vous jusqu’à Coulommiers ?',
        answer:
          'Oui, Coulommiers est à environ 14 km de Crécy-la-Chapelle par la vallée du Grand Morin. Appelez le 06 12 80 07 55 pour confirmer le créneau.',
      },
      {
        question: 'Proposez-vous aussi la peinture de façade et le crépi ?',
        answer:
          'Oui, la rénovation de façades, la peinture et le crépi font partie des prestations annoncées.',
      },
      {
        question: 'Les devis sont-ils gratuits ?',
        answer:
          'Oui, un devis gratuit et un contrôle de toiture sont annoncés sur les fiches consultées — à confirmer lors de la prise de contact.',
      },
    ],
    nearbySlugs: ['guerard', 'coulommes', 'crecy-la-chapelle', 'voulangis'],
    mapPos: { x: 458, y: 212 },
  },
];

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
