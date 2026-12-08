import type { Group, Stage } from './types'

/**
 * GROUP seed content.
 * Figures flagged `placeholder: true` are indicative and must be replaced with
 * validated client data (they are editable fields in the CMS).
 */

export const stages: Stage[] = [
  {
    id: 'nutrition',
    index: 1,
    name: { fr: 'Nutrition', en: 'Nutrition' },
    verb: { fr: 'Formuler', en: 'Formulate' },
    description: {
      fr: "Céréales et matières premières entrent dans l'écosystème. Elles deviennent des aliments composés formulés pour chaque espèce et chaque âge.",
      en: 'Grains and raw materials enter the ecosystem. They become compound feed formulated for every species and every age.',
    },
    keywords: {
      fr: ['Céréales', 'Silos', 'Formulation', 'Granulés', 'Logistique'],
      en: ['Grains', 'Silos', 'Formulation', 'Pellets', 'Logistics'],
    },
    metric: {
      id: 'feed',
      value: 40000,
      unit: { fr: 't / mois', en: 't / month' },
      label: { fr: "d'aliments composés", en: 'of compound feed' },
    },
    color: '#D1B572',
  },
  {
    id: 'hatchery',
    index: 2,
    name: { fr: 'Couvoir', en: 'Hatchery' },
    verb: { fr: 'Faire éclore', en: 'Hatch' },
    description: {
      fr: "Œufs à couver, incubation pilotée, naissance des poussins et des dindonneaux dans des couvoirs automatisés.",
      en: 'Hatching eggs, controlled incubation, and the birth of chicks and turkey poults in automated hatcheries.',
    },
    keywords: {
      fr: ['Œufs', 'Incubation', 'Éclosion', 'Poussins', 'Dindonneaux'],
      en: ['Eggs', 'Incubation', 'Hatching', 'Chicks', 'Turkey poults'],
    },
    metric: {
      id: 'chicks',
      value: 35,
      suffix: ' M',
      unit: { fr: 'poussins / an', en: 'chicks / year' },
      label: { fr: '+ 8,9 M dindonneaux', en: '+ 8.9 M turkey poults' },
    },
    color: '#E9D6A6',
  },
  {
    id: 'farming',
    index: 3,
    name: { fr: 'Élevage', en: 'Farming' },
    verb: { fr: 'Élever', en: 'Raise' },
    description: {
      fr: "Les poussins et dindonneaux rejoignent des fermes à ambiance contrôlée, nourris par la nutrition du groupe et suivis par nos équipes vétérinaires.",
      en: 'Chicks and poults move into climate-controlled farms, fed by the group’s own nutrition and monitored by our veterinary teams.',
    },
    keywords: {
      fr: ['Fermes', 'Bâtiments', 'Ambiance contrôlée', 'Biosécurité', 'Éleveurs'],
      en: ['Farms', 'Barns', 'Controlled climate', 'Biosecurity', 'Farmers'],
    },
    metric: {
      id: 'live',
      value: 36000,
      unit: { fr: 't / an', en: 't / year' },
      label: { fr: 'de dindes et poulets vifs', en: 'of live turkeys and broilers' },
    },
    color: '#82A98A',
  },
  {
    id: 'transformation',
    index: 4,
    name: { fr: 'Transformation', en: 'Transformation' },
    verb: { fr: 'Transformer', en: 'Process' },
    description: {
      fr: "Abattage, découpe, transformation, conditionnement et surgélation : le complexe Goldavi, en construction à Had Soualem, fermera la boucle de la filière.",
      en: 'Slaughter, cutting, processing, packaging and freezing: the Goldavi complex, under construction in Had Soualem, will close the loop of the chain.',
    },
    keywords: {
      fr: ['Abattage', 'Découpe', 'Contrôle qualité', 'Conditionnement', 'Chaîne du froid'],
      en: ['Slaughter', 'Cutting', 'Quality control', 'Packaging', 'Cold chain'],
    },
    metric: {
      id: 'processing',
      value: 2000,
      unit: { fr: 'dindes / heure', en: 'turkeys / hour' },
      label: { fr: 'capacité phase I (Goldavi)', en: 'phase I capacity (Goldavi)' },
    },
    color: '#A9C2C0',
  },
  {
    id: 'food',
    index: 5,
    name: { fr: 'Alimentation', en: 'Food' },
    verb: { fr: 'Nourrir', en: 'Feed' },
    description: {
      fr: "Des produits agroalimentaires — frais, marinés, élaborés, charcuterie — destinés à la grande distribution, aux grossistes, détaillants et à la restauration.",
      en: 'Food products — fresh, marinated, prepared and cold cuts — for modern retail, wholesalers, retailers and food service.',
    },
    keywords: {
      fr: ['Produits finis', 'Distribution', 'Grande distribution', 'Restauration', 'Export'],
      en: ['Finished products', 'Distribution', 'Retail', 'Food service', 'Export'],
    },
    metric: {
      id: 'range',
      value: 4,
      unit: { fr: 'gammes', en: 'ranges' },
      label: { fr: 'frais, marinés, élaborés, charcuterie', en: 'fresh, marinated, prepared, cold cuts' },
    },
    color: '#CC8A5C',
  },
]

export const group: Group = {
  name: 'FFH',
  legalName: 'Fettah Financial Holding',
  signature: { fr: 'Un héritage de valeur. Une vision pour demain.', en: 'A Legacy of Value. A Vision for Tomorrow.' },
  about: {
    fr: [
      "Fettah Financial Holding (FFH) est la holding d'un groupe agro-industriel familial marocain, dirigé par sa deuxième génération.",
      "Né en 2001 avec Maroc Dinde, le Groupe a construit, maillon par maillon, une filière avicole intégrée : nutrition animale, accouvage, élevage et — en cours de déploiement — abattage et transformation. La holding, constituée le 23 décembre 2023, réunit les filiales sous une gouvernance unique. Siège : Casablanca.",
    ],
    en: [
      'Fettah Financial Holding (FFH) is the holding company of a Moroccan family-owned agro-industrial group, led by its second generation.',
      'Founded in 2001 with Maroc Dinde, the Group has built an integrated poultry value chain link by link: animal nutrition, hatching, farming and — currently being rolled out — slaughter and processing. The holding company, formed on 23 December 2023, brings the subsidiaries together under a single governance. Head office: Casablanca.',
    ],
  },
  ambition: {
    fr: 'Contribuer à la souveraineté alimentaire du Maroc en protéines animales.',
    en: 'To contribute to Morocco’s food sovereignty in animal protein.',
  },
  model: {
    lead: { fr: 'Une chaîne de valeur maîtrisée de bout en bout.', en: 'A value chain controlled from end to end.' },
    steps: [
      { title: { fr: 'Nutrition animale', en: 'Animal nutrition' }, text: { fr: 'Sofalim formule et fabrique les aliments.', en: 'Sofalim formulates and manufactures the feed.' } },
      { title: { fr: 'Accouvage', en: 'Hatching' }, text: { fr: 'Sudinde et Poussins Essaouira produisent dindonneaux et poussins d’un jour.', en: 'Sudinde and Poussins Essaouira produce day-old turkey poults and chicks.' } },
      { title: { fr: 'Élevage', en: 'Farming' }, text: { fr: 'Maroc Dinde (dinde) et Dawajine Soualem (poulet de chair) élèvent les volailles.', en: 'Maroc Dinde (turkey) and Dawajine Soualem (broiler) raise the birds.' } },
      { title: { fr: 'Abattage & transformation', en: 'Slaughter & processing' }, text: { fr: 'Goldavi — complexe en construction.', en: 'Goldavi — complex under construction.' } },
      { title: { fr: 'Produits agroalimentaires', en: 'Food products' }, text: { fr: 'Gamme frais, marinés, élaborés, charcuterie.', en: 'Fresh, marinated, prepared and cold-cut ranges.' } },
    ],
    benefits: {
      fr: ['Maîtrise des intrants', 'Traçabilité de l’œuf à l’assiette', 'Qualité homogène', 'Résilience de l’approvisionnement'],
      en: ['Control of inputs', 'Traceability from egg to plate', 'Consistent quality', 'Resilient supply'],
    },
  },
  commitments: [
    { id: 'sovereignty', title: { fr: 'Souveraineté alimentaire', en: 'Food sovereignty' }, body: { fr: 'Produire au Maroc les protéines animales consommées au Maroc.', en: 'Producing in Morocco the animal protein consumed in Morocco.' } },
    { id: 'traceability', title: { fr: 'Traçabilité', en: 'Traceability' }, body: { fr: 'De la matière première jusqu’au produit fini.', en: 'From raw material to finished product.' } },
    { id: 'biosecurity', title: { fr: 'Biosécurité', en: 'Biosecurity' }, body: { fr: 'Biosécurité et suivi vétérinaire des élevages et couvoirs.', en: 'Biosecurity and veterinary monitoring of farms and hatcheries.' } },
    { id: 'quality', title: { fr: 'Qualité', en: 'Quality' }, body: { fr: 'Laboratoire d’analyse interne et procédures de traitement des réclamations.', en: 'In-house analysis laboratory and complaint-handling procedures.' } },
    { id: 'employment', title: { fr: 'Emploi & territoires', en: 'Jobs & communities' }, body: { fr: 'Emploi et ancrage territorial en zones rurales et péri-urbaines.', en: 'Jobs and local roots in rural and peri-urban areas.' } },
    { id: 'environment', title: { fr: 'Environnement', en: 'Environment' }, body: { fr: 'Valorisation des sous-produits d’abattage et traitement des eaux (projet Goldavi).', en: 'Recovery of slaughter by-products and water treatment (Goldavi project).' } },
  ],
  // Draft prepared for validation by the Chairman's office.
  chairman: {
    name: 'Abdelmoula FETTAH',
    title: { fr: 'Président Directeur Général', en: 'Chairman & CEO' },
    placeholder: true,
    message: {
      fr: [
        "Depuis 2001, notre groupe familial s'est construit sur une conviction : la qualité de ce qui arrive dans l'assiette des familles marocaines se décide bien en amont, dès la nutrition animale.",
        "C'est cette conviction qui nous a conduits à maîtriser, maillon après maillon, l'ensemble de la filière avicole — de l'élevage à l'accouvage, de la nutrition animale à la transformation, avec le complexe Goldavi en construction. Cette intégration n'est pas une fin en soi : elle est la garantie d'une traçabilité complète, d'une exigence sanitaire constante et d'une performance durable pour nos partenaires.",
        "Notre force, ce sont avant tout les femmes et les hommes qui font vivre nos sites chaque jour, ainsi que les éleveurs, fournisseurs et clients qui nous accordent leur confiance. Ensemble, nous poursuivrons notre développement avec le même sens des responsabilités envers nos territoires, nos collaborateurs et les générations futures.",
        "Contribuer à la souveraineté alimentaire du Maroc est une mission qui oblige. Nous l'assumons avec fierté, rigueur et ambition.",
      ],
      en: [
        'Since 2001, our family group has been built on one conviction: the quality of what reaches the tables of Moroccan families is decided far upstream, starting with animal nutrition.',
        'This conviction led us to master, link by link, the entire poultry value chain — from farming to hatching, from animal nutrition to processing, with the Goldavi complex now under construction. Integration is not an end in itself: it is the guarantee of full traceability, uncompromising food safety and lasting performance for our partners.',
        'Our strength lies first in the women and men who bring our sites to life every day, and in the farmers, suppliers and customers who place their trust in us. Together, we will continue to grow with the same sense of responsibility towards our regions, our people and future generations.',
        'Contributing to Morocco’s food sovereignty is a mission that commands respect. We embrace it with pride, rigour and ambition.',
      ],
    },
  },
  vision: {
    fr: "Contribuer à la souveraineté alimentaire du Maroc en protéines animales, en bâtissant une filière avicole intégrée de référence.",
    en: 'To contribute to Morocco’s food sovereignty in animal protein by building a reference integrated poultry value chain.',
  },
  mission: {
    fr: "Maîtriser chaque maillon — de la nutrition animale au produit fini — pour garantir qualité, traçabilité et accessibilité.",
    en: 'To master every link — from animal nutrition to finished product — guaranteeing quality, traceability and accessibility.',
  },
  values: [
    {
      id: 'integration',
      title: { fr: 'Intégration', en: 'Integration' },
      body: {
        fr: 'Chaque métier renforce le suivant. La performance du groupe est celle de la chaîne entière.',
        en: 'Every business strengthens the next. The group performs as one chain.',
      },
    },
    {
      id: 'precision',
      title: { fr: 'Précision', en: 'Precision' },
      body: {
        fr: 'Formulation, incubation, ambiance, froid : nos métiers se jouent au degré et au gramme près.',
        en: 'Formulation, incubation, climate, cold chain: our businesses are measured to the degree and the gram.',
      },
    },
    {
      id: 'trust',
      title: { fr: 'Confiance', en: 'Trust' },
      body: {
        fr: 'Traçabilité complète et exigence sanitaire, pour nos clients comme pour les consommateurs.',
        en: 'Full traceability and sanitary rigour, for our customers and for consumers.',
      },
    },
    {
      id: 'people',
      title: { fr: 'Engagement', en: 'Commitment' },
      body: {
        fr: 'Plus de 1 200 collaborateurs et un réseau d’éleveurs partenaires, qui font vivre les territoires.',
        en: 'More than 1,200 employees and a network of partner farmers, bringing regions to life.',
      },
    },
  ],
  figures: [
    { id: 'years', value: 25, unit: { fr: 'ans', en: 'years' }, label: { fr: "d'expérience, depuis 2001", en: 'of experience, since 2001' } },
    { id: 'companies', value: 6, unit: { fr: 'filiales', en: 'subsidiaries' }, label: { fr: 'une filière intégrée', en: 'one integrated chain' } },
    { id: 'people', value: 1200, suffix: '+', unit: { fr: 'collaborateurs', en: 'employees' }, label: { fr: 'dans le Groupe', en: 'across the Group' } },
    { id: 'feed', value: 40000, unit: { fr: 't / mois', en: 't / month' }, label: { fr: "d'aliments — capacité 90 t/h", en: 'of feed — 90 t/h capacity' } },
    { id: 'poults', value: 8.9, decimals: 1, suffix: ' M', unit: { fr: 'dindonneaux / an', en: 'turkey poults / year' }, label: { fr: 'Sudinde', en: 'Sudinde' } },
    { id: 'chicks', value: 35, suffix: ' M', unit: { fr: 'poussins / an', en: 'chicks / year' }, label: { fr: 'Poussins Essaouira', en: 'Poussins Essaouira' } },
    { id: 'live', value: 36000, unit: { fr: 't / an', en: 't / year' }, label: { fr: 'de dindes et poulets vifs', en: 'of live turkeys and broilers' } },
  ],
  story: [
    { id: '2001', period: '2001', title: { fr: 'Maroc Dinde', en: 'Maroc Dinde' }, heading: { fr: 'Le premier métier du Groupe.', en: 'The Group’s first business.' }, body: { fr: 'Le 30 novembre 2001, Maroc Dinde démarre l’élevage de dinde de chair : la pierre fondatrice du Groupe.', en: 'On 30 November 2001, Maroc Dinde starts turkey farming: the founding stone of the Group.' }, stage: 'farming' },
    { id: '2004', period: '2004', title: { fr: 'Sudinde', en: 'Sudinde' }, heading: { fr: 'Remonter vers l’accouvage.', en: 'Moving upstream into hatching.' }, body: { fr: 'Créée en 2003, Sudinde démarre le 3 janvier 2004 : reproducteurs dinde, œufs à couver et dindonneaux d’un jour.', en: 'Founded in 2003, Sudinde starts on 3 January 2004: turkey breeders, hatching eggs and day-old poults.' }, stage: 'hatchery' },
    { id: '2009', period: '2009', title: { fr: 'Dawajine Soualem', en: 'Dawajine Soualem' }, heading: { fr: 'Le poulet de chair.', en: 'Broiler chicken.' }, body: { fr: 'Le 7 janvier 2009, Dawajine Soualem ouvre le Groupe à l’élevage de poulet de chair.', en: 'On 7 January 2009, Dawajine Soualem opens the Group to broiler farming.' }, stage: 'farming' },
    { id: '2014', period: '2014', title: { fr: 'Sofalim', en: 'Sofalim' }, heading: { fr: 'La nutrition animale.', en: 'Animal nutrition.' }, body: { fr: 'L’usine Sofalim entre en activité le 1er octobre 2014 à Sahel Ouled Hriz : le Groupe maîtrise désormais ses aliments.', en: 'The Sofalim mill starts operating on 1 October 2014 in Sahel Ouled Hriz: the Group now controls its feed.' }, stage: 'nutrition' },
    { id: '2015', period: '2015', title: { fr: 'Goldavi', en: 'Goldavi' }, heading: { fr: 'Préparer l’aval.', en: 'Preparing the downstream.' }, body: { fr: 'Création de Goldavi le 10 avril 2015, future société d’abattage et de transformation du Groupe.', en: 'Goldavi is founded on 10 April 2015 as the Group’s future slaughter and processing company.' }, stage: 'transformation' },
    { id: '2019', period: '2019', title: { fr: 'Poussins Essaouira', en: 'Poussins Essaouira' }, heading: { fr: 'L’accouvage du poulet.', en: 'Broiler hatching.' }, body: { fr: 'Poussins Essaouira rejoint le Groupe : couvoirs de poussins de chair d’un jour à Essaouira puis Ben Ahmed.', en: 'Poussins Essaouira joins the Group: day-old broiler chick hatcheries in Essaouira, then Ben Ahmed.' }, stage: 'hatchery' },
    { id: '2023', period: '2023', title: { fr: 'Fettah Financial Holding', en: 'Fettah Financial Holding' }, heading: { fr: 'Une gouvernance unique.', en: 'A single governance.' }, body: { fr: 'Le 23 décembre 2023, la holding FFH est constituée et réunit les filiales sous une gouvernance unique.', en: 'On 23 December 2023, the FFH holding company is formed, bringing the subsidiaries under a single governance.' } },
    { id: '2026', period: '2026', title: { fr: 'Goldavi', en: 'Goldavi' }, heading: { fr: 'Fermer la boucle.', en: 'Closing the loop.' }, body: { fr: 'Le complexe d’abattage et de transformation de Had Soualem est en construction ; phase II prévue en 2027.', en: 'The slaughter and processing complex in Had Soualem is under construction; phase II planned for 2027.' }, stage: 'transformation' },
  ],
  headquarters: {
    address: {
      fr: 'Vision Center, Immeuble C, Bureau 37 — Quartier Sidi Maarouf, Casablanca, Maroc',
      en: 'Vision Center, Building C, Office 37 — Sidi Maarouf, Casablanca, Morocco',
    },
    city: 'Casablanca',
    // Phone to be provided by the group (empty = hidden).
    phone: '',
    email: 'contact@ffh.ma',
    coords: { lat: 33.5731, lng: -7.5898 },
  },
  social: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'Instagram', url: 'https://www.instagram.com/' },
  ],
}
