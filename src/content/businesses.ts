import type { Business, Domain, Vertical } from './types'

/**
 * ECOSYSTEM content — source: "Contenu site web FFH" (client spreadsheet).
 *
 * Architecture: Domain → Vertical (activity) → Business (company).
 * Adding an activity or a company is a content change, not a code change.
 * Fields marked `placeholder: true` still contain approximations (map coordinates,
 * missing figures) to be confirmed by the group.
 */

export const domains: Domain[] = [
  {
    id: 'poultry',
    name: { fr: 'Filière avicole intégrée', en: 'Integrated poultry chain' },
    description: {
      fr: 'Une chaîne de valeur maîtrisée de bout en bout : nutrition animale, accouvage, élevage, abattage et transformation.',
      en: 'A value chain controlled from end to end: animal nutrition, hatching, farming, slaughter and processing.',
    },
    verticals: ['animal-nutrition', 'hatchery', 'farming', 'processing'],
  },
]

const phoneGroup = '05 22 96 37 43'

export const verticals: Vertical[] = [
  {
    id: 'animal-nutrition',
    slug: { fr: 'nutrition-animale', en: 'animal-nutrition' },
    order: 1,
    name: { fr: 'Nutrition animale', en: 'Animal nutrition' },
    description: {
      fr: 'Aliments composés pour volailles, ruminants et équins (gamme Sofahorse).',
      en: 'Compound feed for poultry, ruminants and horses (Sofahorse range).',
    },
    intro: {
      fr: "Sofalim est le pilier nutrition du Groupe : elle formule et fabrique des aliments composés pour volailles (dinde, poulet de chair, poussin, pondeuse), ruminants et équins (gamme Sofahorse). Deux unités de production, volailles et ruminants, sur le site de Sahel Ouled Hriz (Berrechid).",
      en: 'Sofalim is the Group’s nutrition pillar: it formulates and manufactures compound feed for poultry (turkey, broiler, chick, layer), ruminants and horses (Sofahorse range). Two production units, poultry and ruminants, on the Sahel Ouled Hriz site (Berrechid).',
    },
    output: { fr: 'Aliments composés', en: 'Compound feed' },
    image: { src: '/media/sofalim-aerial.webp', alt: { fr: 'Site industriel Sofalim', en: 'Sofalim industrial site' }, width: 800, height: 449 },
    stages: ['nutrition'],
    details: {
      facts: [
        { label: { fr: 'Expérience', en: 'Experience' }, value: { fr: 'Plus de 10 ans — usine en activité depuis le 1er octobre 2014', en: 'Over 10 years — mill operating since 1 October 2014' } },
        { label: { fr: 'Volumes', en: 'Volumes' }, value: { fr: '40 000 t d’aliments / mois (480 000 t / an)', en: '40,000 t of feed / month (480,000 t / year)' } },
        { label: { fr: 'Collaborateurs', en: 'Employees' }, value: { fr: '394 (techniciens, qualité, laboratoire)', en: '394 (technicians, quality, laboratory)' } },
        { label: { fr: 'Couverture', en: 'Coverage' }, value: { fr: 'Nationale : élevages du Groupe et clients externes', en: 'National: Group farms and external customers' } },
      ],
      expertise: {
        fr: ['Formulation sur mesure par espèce et par stade', 'Ligne prémix intégrée et automatique', 'Process maîtrisé : conditionnement à 70–85 °C, granulation, floconnage', 'Laboratoire d’analyse interne', 'Traçabilité complète de la matière première au produit livré', 'Achat international des matières premières'],
        en: ['Tailor-made formulation by species and growth stage', 'Integrated, automated premix line', 'Controlled process: conditioning at 70–85 °C, pelleting, flaking', 'In-house analysis laboratory', 'Full traceability from raw material to delivered product', 'International sourcing of raw materials'],
      },
      products: {
        fr: ['Volailles : dinde de chair, poulet de chair, poussin, pondeuse — en farine, miettes ou granulés', 'Ruminants : granulés, floconnés, muesli', 'Équins (Sofahorse) : Breeding, Energy+, Sport Mix (floconnés) ; Tbourida, Sport, Étalon, Jument & Poulain, Entretien (granulés)'],
        en: ['Poultry: turkey, broiler, chick and layer feed — mash, crumbles or pellets', 'Ruminants: pellets, flakes, muesli', 'Horses (Sofahorse): Breeding, Energy+, Sport Mix (flaked); Tbourida, Sport, Stallion, Mare & Foal, Maintenance (pelleted)'],
      },
      capacity: {
        fr: ['90 t/h : unité volailles 60 t/h + unité ruminants 30 t/h', 'Stockage matières premières : 157 000 t (silos et stockage à plat)', 'Expédition : 4 postes vrac + 4 postes sacs'],
        en: ['90 t/h: poultry unit 60 t/h + ruminant unit 30 t/h', 'Raw material storage: 157,000 t (silos and flat storage)', 'Dispatch: 4 bulk + 4 bagged loading points'],
      },
      sites: {
        fr: ['Usine : Douar Joualla, Commune Sahel Ouled Hriz, Province de Berrechid (Had Soualem)', 'Siège : 104 Bd Abdelmoumen, angle rue Murillo, Quartier Plateau, 20100 Casablanca'],
        en: ['Mill: Douar Joualla, Sahel Ouled Hriz, Berrechid Province (Had Soualem)', 'Head office: 104 Bd Abdelmoumen, corner of rue Murillo, Plateau, 20100 Casablanca'],
      },
      certifications: { fr: 'ISO 9001 et ISO 22000', en: 'ISO 9001 and ISO 22000' },
      commitments: {
        fr: ['Qualité et sécurité des aliments', 'Traçabilité port – usine – élevage', 'Écoute client : procédure de traitement des réclamations'],
        en: ['Feed quality and safety', 'Port – mill – farm traceability', 'Customer care: complaint-handling procedure'],
      },
      phone: '+212 522 96 37 43',
      email: 'contact@sofalim.ma',
      ctas: { fr: ['Demander un devis aliment', 'Télécharger la brochure Sofahorse'], en: ['Request a feed quote', 'Download the Sofahorse brochure'] },
    },
  },
  {
    id: 'hatchery',
    slug: { fr: 'accouvage', en: 'hatchery' },
    order: 2,
    name: { fr: 'Accouvage', en: 'Hatching' },
    description: {
      fr: 'Dindonneaux et poussins d’un jour pour les élevages du Groupe et les éleveurs du Royaume.',
      en: 'Day-old turkey poults and chicks for the Group’s farms and farmers across the Kingdom.',
    },
    intro: {
      fr: "Le pôle accouvage produit les dindonneaux et poussins d'un jour qui alimentent les élevages du Groupe et les éleveurs du Royaume. Sudinde conduit les reproducteurs dinde et le couvoir : élevage des troupeaux parentaux importés, production d'œufs à couver et éclosion de dindonneaux d'un jour. Poussins Essaouira et Sonavic exploitent des couvoirs de poussins de chair d'un jour.",
      en: 'The hatching division produces the day-old turkey poults and chicks that supply the Group’s farms and farmers across the Kingdom. Sudinde runs turkey breeders and the hatchery: imported parent flocks, hatching-egg production and hatching of day-old poults. Poussins Essaouira and Sonavic operate day-old broiler chick hatcheries.',
    },
    output: { fr: 'Poussins & dindonneaux d’un jour', en: 'Day-old chicks & poults' },
    image: { src: '/media/activities/hatchery.webp', alt: { fr: 'Couvoir', en: 'Hatchery' }, width: 1600, height: 1000 },
    stages: ['hatchery'],
    details: {
      facts: [
        { label: { fr: 'Expérience', en: 'Experience' }, value: { fr: 'Sudinde : plus de 20 ans (activité démarrée le 3 janvier 2004) · Poussins Essaouira : depuis 2019', en: 'Sudinde: over 20 years (started 3 January 2004) · Poussins Essaouira: since 2019' } },
        { label: { fr: 'Chiffre d’affaires', en: 'Revenue' }, value: { fr: '220 MMAD', en: 'MAD 220 million' } },
        { label: { fr: 'Volumes annuels', en: 'Annual volumes' }, value: { fr: '8,9 M dindonneaux · 35 M poussins', en: '8.9 M turkey poults · 35 M chicks' } },
        { label: { fr: 'Collaborateurs', en: 'Employees' }, value: { fr: 'Sudinde : 187 · Poussins Essaouira : 173', en: 'Sudinde: 187 · Poussins Essaouira: 173' } },
        { label: { fr: 'Couverture', en: 'Coverage' }, value: { fr: 'Nationale : élevages du Groupe, éleveurs agrégés et indépendants ; côte atlantique et nord-est pour Poussins Essaouira et Sonavic', en: 'National: Group farms, contracted and independent farmers; Atlantic coast and north-east for Poussins Essaouira and Sonavic' } },
      ],
      expertise: {
        fr: ['Partenariat génétique avec Aviagen Turkeys (lignées B.U.T. Premium et Nicholas Select)', 'Conduite de troupeaux reproducteurs importés (élevage puis ponte) et insémination artificielle', 'Incubation et éclosion à cadence industrielle', 'Suivi sanitaire : sérologie régulière des lots (MS, MG, MM, ORT) par un cabinet vétérinaire', 'Poussins de chair : souches de référence internationale avec Ross et Cobb'],
        en: ['Genetic partnership with Aviagen Turkeys (B.U.T. Premium and Nicholas Select lines)', 'Management of imported breeder flocks (rearing then laying) and artificial insemination', 'Industrial-scale incubation and hatching', 'Health monitoring: regular flock serology (MS, MG, MM, ORT) by a veterinary practice', 'Broiler chicks: internationally recognised Ross and Cobb strains'],
      },
      products: { fr: ['Dindonneaux d’un jour (dinde de chair)', 'Poussins de chair d’un jour'], en: ['Day-old turkey poults (meat turkey)', 'Day-old broiler chicks'] },
      capacity: {
        fr: ['Sudinde : 12 fermes (6 d’élevage, 6 de ponte) — 47 952 m² ; jusqu’à 171 000 dindonneaux / semaine', 'Poussins Essaouira : 2 couvoirs (Essaouira 5 000 m², Ben Ahmed 2 000 m²) et 9 fermes — 59 000 m² ; 700 000 poussins / semaine'],
        en: ['Sudinde: 12 farms (6 rearing, 6 laying) — 47,952 m²; up to 171,000 poults / week', 'Poussins Essaouira: 2 hatcheries (Essaouira 5,000 m², Ben Ahmed 2,000 m²) and 9 farms — 59,000 m²; 700,000 chicks / week'],
      },
      sites: {
        fr: ['Sudinde : fermes de Zitouna, Bouchane, Roda, Sania et Chrifia (4 régions)', 'Poussins Essaouira : couvoirs d’Essaouira et de Ben Ahmed'],
        en: ['Sudinde: Zitouna, Bouchane, Roda, Sania and Chrifia farms (4 regions)', 'Poussins Essaouira: Essaouira and Ben Ahmed hatcheries'],
      },
      // None documented yet (shown only when filled in).
      certifications: { fr: '', en: '' },
      commitments: {
        fr: ['Biosécurité stricte des fermes et couvoirs', 'Suivi vétérinaire et sérologique de chaque lot', 'Traçabilité des lots, du troupeau parental au dindonneau et poussin livré'],
        en: ['Strict biosecurity on farms and hatcheries', 'Veterinary and serological monitoring of every flock', 'Batch traceability, from parent flock to delivered poult and chick'],
      },
      phone: phoneGroup,
      ctas: { fr: ['Commander des dindonneaux / poussins', 'Devenir éleveur partenaire'], en: ['Order poults / chicks', 'Become a partner farmer'] },
    },
  },
  {
    id: 'farming',
    slug: { fr: 'elevage', en: 'farming' },
    order: 3,
    name: { fr: 'Élevage de volailles', en: 'Poultry farming' },
    description: {
      fr: 'Dinde de chair et poulet de chair, élevés en fermes du Groupe et chez des éleveurs partenaires.',
      en: 'Meat turkeys and broilers, raised on Group farms and with partner farmers.',
    },
    intro: {
      fr: "Pierre fondatrice du Groupe, l'élevage réunit deux filiales : Maroc Dinde, dinde de chair depuis 2001 et premier métier du Groupe, et Dawajine Soualem, poulet de chair depuis 2009. Les volailles sont nourries avec les aliments Sofalim et proviennent pour l'essentiel des couvoirs du Groupe. Elles sont livrées vivantes aux abattoirs et négociants, au travers d'un réseau de fermes du Groupe et d'éleveurs partenaires.",
      en: 'The founding stone of the Group, farming brings together two subsidiaries: Maroc Dinde, meat turkeys since 2001 and the Group’s first business, and Dawajine Soualem, broilers since 2009. The birds are fed with Sofalim feed and come mostly from the Group’s hatcheries. They are delivered live to slaughterhouses and traders, through a network of Group farms and partner farmers.',
    },
    output: { fr: 'Volailles vives', en: 'Live birds' },
    image: { src: '/media/activities/farming.webp', alt: { fr: 'Élevage', en: 'Farming' }, width: 1600, height: 1000 },
    stages: ['farming'],
    details: {
      facts: [
        { label: { fr: 'Expérience', en: 'Experience' }, value: { fr: 'Maroc Dinde : 25 ans (depuis le 30 novembre 2001) · Dawajine Soualem : 17 ans (depuis le 7 janvier 2009)', en: 'Maroc Dinde: 25 years (since 30 November 2001) · Dawajine Soualem: 17 years (since 7 January 2009)' } },
        { label: { fr: 'Chiffre d’affaires', en: 'Revenue' }, value: { fr: '600 MMAD', en: 'MAD 600 million' } },
        { label: { fr: 'Volumes annuels', en: 'Annual volumes' }, value: { fr: '≈ 36 000 t de dindes vives · ≈ 6 200 t de poulet', en: '≈ 36,000 t of live turkeys · ≈ 6,200 t of broilers' } },
        { label: { fr: 'Collaborateurs', en: 'Employees' }, value: { fr: 'Maroc Dinde : 256 · Dawajine Soualem : 80', en: 'Maroc Dinde: 256 · Dawajine Soualem: 80' } },
        { label: { fr: 'Couverture', en: 'Coverage' }, value: { fr: 'Clientèle nationale d’abattoirs et de négociants en vif (121)', en: 'National customer base of slaughterhouses and live-bird traders (121)' } },
      ],
      expertise: {
        fr: ['Élevage de dinde lourde : mâles de 18 à 22 kg, femelles d’environ 10 kg, sujets calibrés', 'Poulet de chair standard (≈ 1,7 kg)', 'Essais nutritionnels terrain menés avec Sofalim', 'Modernisation continue des bâtiments (ventilation, tapis à fientes)'],
        en: ['Heavy turkey farming: males of 18 to 22 kg, females of about 10 kg, graded birds', 'Standard broiler (≈ 1.7 kg)', 'On-farm nutrition trials with Sofalim', 'Continuous modernisation of houses (ventilation, manure belts)'],
      },
      products: { fr: ['Dinde de chair vive (mâles et femelles) pour abattoirs et marché vif', 'Poulet de chair vif'], en: ['Live meat turkeys (males and females) for slaughterhouses and the live market', 'Live broilers'] },
      capacity: {
        fr: ['Maroc Dinde : 23 fermes — 222 500 m² ; 2,75 M dindes mises en place / an', 'Dawajine Soualem : 9 fermes — 60 700 m² ; 3,1 M poulets / an'],
        en: ['Maroc Dinde: 23 farms — 222,500 m²; 2.75 M turkeys placed / year', 'Dawajine Soualem: 9 farms — 60,700 m²; 3.1 M broilers / year'],
      },
      sites: {
        fr: ['Siège : Km 31 Route d’El Jadida, Sahel, Had Soualem (Berrechid)', 'Fermes dinde : Foukra, Chtouka, Ouled Saïd, Fédalate, Benslimane', 'Fermes poulet : Boulaouane, Oulad Saïd'],
        en: ['Head office: Km 31 El Jadida Road, Sahel, Had Soualem (Berrechid)', 'Turkey farms: Foukra, Chtouka, Ouled Saïd, Fédalate, Benslimane', 'Broiler farms: Boulaouane, Oulad Saïd'],
      },
      // None documented yet (shown only when filled in).
      certifications: { fr: '', en: '' },
      commitments: {
        fr: ['Biosécurité des élevages', 'Bien-être animal : ventilation et litière des bâtiments', 'Nutrition optimisée avec Sofalim'],
        en: ['Farm biosecurity', 'Animal welfare: ventilation and litter management', 'Nutrition optimised with Sofalim'],
      },
      phone: phoneGroup,
      ctas: { fr: ['Acheter des dindes / poulets vifs', 'Devenir éleveur partenaire'], en: ['Buy live turkeys / broilers', 'Become a partner farmer'] },
    },
  },
  {
    id: 'processing',
    slug: { fr: 'abattage-transformation', en: 'processing' },
    order: 4,
    name: { fr: 'Abattage & transformation', en: 'Slaughter & processing' },
    description: {
      fr: 'Le complexe Goldavi, en construction à Had Soualem, fermera la boucle de la filière.',
      en: 'The Goldavi complex, under construction in Had Soualem, will close the loop of the chain.',
    },
    intro: {
      fr: "Goldavi est l'aval industriel du Groupe : un complexe d'abattage, de découpe et de transformation de volailles (dinde et poulet), aujourd'hui en construction à Had Soualem. Il fermera la boucle de la filière intégrée en transformant les volailles du Groupe en produits frais et élaborés pour le marché marocain.",
      en: 'Goldavi is the Group’s industrial downstream: a poultry (turkey and broiler) slaughter, cutting and processing complex, currently under construction in Had Soualem. It will close the loop of the integrated chain by turning the Group’s birds into fresh and prepared products for the Moroccan market.',
    },
    image: { src: '/media/activities/processing.webp', alt: { fr: 'Abattage et transformation', en: 'Slaughter and processing' }, width: 1600, height: 1000 },
    stages: ['transformation', 'food'],
    details: {
      facts: [
        { label: { fr: 'Statut', en: 'Status' }, value: { fr: 'Société créée le 10 avril 2015 ; usine en cours de construction', en: 'Company founded on 10 April 2015; plant under construction' } },
        { label: { fr: 'Capacité visée', en: 'Target capacity' }, value: { fr: '140 puis 200 t de vif / jour', en: '140 then 200 t of live birds / day' } },
        { label: { fr: 'Emplois', en: 'Jobs' }, value: { fr: '579 emplois directs à terme ; recrutement en cours', en: '579 direct jobs at full capacity; recruitment under way' } },
        { label: { fr: 'Couverture', en: 'Coverage' }, value: { fr: 'Réseau national prévu, B2B et B2C : grande distribution, grossistes, détaillants, CHR, marchés publics', en: 'Planned national network, B2B and B2C: modern retail, wholesalers, retailers, food service, public tenders' } },
      ],
      expertise: {
        fr: ['Process complet : réception des vifs, saignée, échaudage, plumaison, éviscération, refroidissement, découpe primaire et secondaire, transformation, conditionnement, surgélation', 'Approvisionnement intégré auprès des élevages du Groupe', 'Valorisation des sous-produits (phase 3)'],
        en: ['Complete process: live-bird reception, bleeding, scalding, plucking, evisceration, chilling, primary and secondary cutting, processing, packaging, freezing', 'Integrated supply from the Group’s farms', 'By-product recovery (phase 3)'],
      },
      products: {
        fr: ['Phase I (démarrage) : volailles fraîches, marinés, hachés, saucisses', 'Phase II (2027) : charcuterie cuite, plats préparés, panés', 'Volailles spéciales'],
        en: ['Phase I (start-up): fresh poultry, marinated, minced, sausages', 'Phase II (2027): cooked cold cuts, ready meals, breaded products', 'Speciality poultry'],
      },
      capacity: {
        fr: ['Phase 1 : 100 t de dindes + 40 t de poulets vifs / jour — 2 000 dindes / h et 4 000 poulets / h', 'Phase 2 : 120 t + 80 t / jour — 2 500 dindes / h et 8 000 poulets / h', 'Phase 3 : unité de valorisation des sous-produits', 'Surface de production : 20 000 m²'],
        en: ['Phase 1: 100 t of turkeys + 40 t of live broilers / day — 2,000 turkeys / h and 4,000 broilers / h', 'Phase 2: 120 t + 80 t / day — 2,500 turkeys / h and 8,000 broilers / h', 'Phase 3: by-product recovery unit', 'Production area: 20,000 m²'],
      },
      sites: { fr: ['Aïn Sayarni, Route de Berrechid, Had Soualem'], en: ['Aïn Sayarni, Berrechid Road, Had Soualem'] },
      // None documented yet (shown only when filled in).
      certifications: { fr: '', en: '' },
      commitments: {
        fr: ['Économie circulaire : valorisation des sous-produits', 'Traitement des eaux usées', 'Création d’emplois locaux'],
        en: ['Circular economy: by-product recovery', 'Wastewater treatment', 'Local job creation'],
      },
      ctas: { fr: ['Devenir distributeur / partenaire'], en: ['Become a distributor / partner'] },
    },
  },
]

const logo = (slug: string, name: string): Business['logo'] => ({
  src: `/brand/companies/${slug}.svg`,
  onDark: `/brand/companies/${slug}-white.svg`,
  alt: { fr: `Logo ${name}`, en: `${name} logo` },
})

export const businesses: Business[] = [
  {
    slug: 'sofalim',
    name: 'SOFALIM',
    logo: logo('sofalim', 'SOFALIM'),
    tagline: { fr: 'Nutrition et alimentation animale', en: 'Animal nutrition and feed' },
    hero: { src: '/media/sofalim-aerial.webp', alt: { fr: 'Vue aérienne du site industriel Sofalim', en: 'Aerial view of the Sofalim industrial site' }, width: 800, height: 449 },
    vertical: 'animal-nutrition',
    stage: 'nutrition',
    category: { fr: 'Nutrition animale', en: 'Animal nutrition' },
    statement: { fr: 'Le pilier nutrition du Groupe.', en: 'The Group’s nutrition pillar.' },
    description: {
      fr: 'Sofalim formule et fabrique des aliments composés pour volailles, ruminants et équins (gamme Sofahorse).',
      en: 'Sofalim formulates and manufactures compound feed for poultry, ruminants and horses (Sofahorse range).',
    },
    about: {
      fr: [
        'Sofalim produit des aliments composés pour volailles (dinde, poulet de chair, poussin, pondeuse), ruminants et équins, sur deux unités de production — volailles et ruminants — à Sahel Ouled Hriz (Berrechid).',
        'Usine en activité depuis le 1er octobre 2014, laboratoire d’analyse interne et traçabilité complète de la matière première au produit livré. Sofalim est certifiée ISO 9001 et ISO 22000.',
      ],
      en: [
        'Sofalim produces compound feed for poultry (turkey, broiler, chick, layer), ruminants and horses, on two production units — poultry and ruminants — in Sahel Ouled Hriz (Berrechid).',
        'Mill operating since 1 October 2014, in-house analysis laboratory and full traceability from raw material to delivered product. Sofalim is ISO 9001 and ISO 22000 certified.',
      ],
    },
    figures: [
      { id: 'capacity', value: 90, unit: { fr: 't / h', en: 't / h' }, label: { fr: 'capacité de production', en: 'production capacity' } },
      { id: 'volume', value: 40000, unit: { fr: 't / mois', en: 't / month' }, label: { fr: 'd’aliments produits', en: 'of feed produced' } },
      { id: 'storage', value: 157000, unit: { fr: 't', en: 't' }, label: { fr: 'de stockage matières premières', en: 'raw material storage' } },
      { id: 'people', value: 394, unit: { fr: 'collaborateurs', en: 'employees' }, label: { fr: 'techniciens, qualité, laboratoire', en: 'technicians, quality, laboratory' } },
    ],
    expertise: [
      { title: { fr: 'Formulation', en: 'Formulation' }, body: { fr: 'Sur mesure par espèce et par stade ; ligne prémix intégrée et automatique.', en: 'Tailor-made by species and stage; integrated, automated premix line.' } },
      { title: { fr: 'Process', en: 'Process' }, body: { fr: 'Conditionnement à 70–85 °C, granulation, floconnage.', en: 'Conditioning at 70–85 °C, pelleting, flaking.' } },
      { title: { fr: 'Laboratoire', en: 'Laboratory' }, body: { fr: 'Analyses internes et traçabilité port – usine – élevage.', en: 'In-house analysis and port – mill – farm traceability.' } },
    ],
    capacity: [
      { label: { fr: 'Production', en: 'Production' }, value: { fr: '90 t/h', en: '90 t/h' }, detail: { fr: 'Unité volailles 60 t/h + unité ruminants 30 t/h', en: 'Poultry unit 60 t/h + ruminant unit 30 t/h' } },
      { label: { fr: 'Stockage', en: 'Storage' }, value: { fr: '157 000 t', en: '157,000 t' }, detail: { fr: 'Silos et stockage à plat', en: 'Silos and flat storage' } },
      { label: { fr: 'Expédition', en: 'Dispatch' }, value: { fr: '4 postes vrac + 4 postes sacs', en: '4 bulk + 4 bagged loading points' } },
    ],
    products: [
      { id: 'poultry', name: { fr: 'Volailles', en: 'Poultry' }, description: { fr: 'Dinde, poulet de chair, poussin, pondeuse — farine, miettes ou granulés.', en: 'Turkey, broiler, chick, layer — mash, crumbles or pellets.' } },
      { id: 'ruminants', name: { fr: 'Ruminants', en: 'Ruminants' }, description: { fr: 'Granulés, floconnés, muesli.', en: 'Pellets, flakes, muesli.' } },
      { id: 'sofahorse', name: { fr: 'Équins — Sofahorse', en: 'Horses — Sofahorse' }, description: { fr: 'Breeding, Energy+, Sport Mix, Tbourida, Sport, Étalon, Jument & Poulain, Entretien.', en: 'Breeding, Energy+, Sport Mix, Tbourida, Sport, Stallion, Mare & Foal, Maintenance.' } },
    ],
    sites: [
      { id: 'sofalim-mill', name: { fr: 'Usine Sofalim', en: 'Sofalim mill' }, city: 'Sahel Ouled Hriz', region: { fr: 'Province de Berrechid', en: 'Berrechid Province' }, type: { fr: 'Usine', en: 'Mill' }, coords: { lat: 33.4, lng: -7.8 }, business: 'sofalim', placeholder: true },
    ],
    certifications: [
      { name: 'ISO 9001', scope: { fr: 'Management de la qualité', en: 'Quality management' } },
      { name: 'ISO 22000', scope: { fr: 'Sécurité des denrées alimentaires', en: 'Food safety management' } },
    ],
    commitments: [
      { title: { fr: 'Qualité', en: 'Quality' }, body: { fr: 'Qualité et sécurité des aliments.', en: 'Feed quality and safety.' } },
      { title: { fr: 'Traçabilité', en: 'Traceability' }, body: { fr: 'Du port à l’usine, jusqu’à l’élevage.', en: 'From port to mill, all the way to the farm.' } },
      { title: { fr: 'Écoute client', en: 'Customer care' }, body: { fr: 'Procédure de traitement des réclamations.', en: 'Complaint-handling procedure.' } },
    ],
    suppliesTo: ['sudinde', 'poussins-essaouira', 'sonavic', 'maroc-dinde', 'dawajine-soualem'],
    contact: { email: 'contact@sofalim.ma', phone: '+212 522 96 37 43' },
    founded: 2014,
  },
  {
    slug: 'sudinde',
    name: 'SUDINDE',
    logo: logo('sudinde', 'SUDINDE'),
    tagline: { fr: 'N° 1 marocain en accouvage dinde', en: 'Morocco’s No. 1 turkey hatchery' },
    vertical: 'hatchery',
    stage: 'hatchery',
    category: { fr: 'Reproducteurs & couvoir dinde', en: 'Turkey breeders & hatchery' },
    statement: { fr: 'N° 1 marocain en accouvage dinde.', en: 'Morocco’s No. 1 turkey hatchery.' },
    description: {
      fr: 'Reproducteurs dinde et couvoir : troupeaux parentaux importés, œufs à couver et dindonneaux d’un jour.',
      en: 'Turkey breeders and hatchery: imported parent flocks, hatching eggs and day-old poults.',
    },
    about: {
      fr: [
        'Sudinde élève des troupeaux parentaux importés, produit les œufs à couver et fait éclore des dindonneaux d’un jour pour les élevages du Groupe et les éleveurs du Royaume.',
        'Activité démarrée le 3 janvier 2004, en partenariat génétique avec Aviagen Turkeys (lignées B.U.T. Premium et Nicholas Select).',
      ],
      en: [
        'Sudinde rears imported parent flocks, produces hatching eggs and hatches day-old turkey poults for the Group’s farms and farmers across the Kingdom.',
        'Operating since 3 January 2004, in genetic partnership with Aviagen Turkeys (B.U.T. Premium and Nicholas Select lines).',
      ],
    },
    figures: [
      { id: 'poults', value: 8.9, decimals: 1, suffix: ' M', unit: { fr: 'dindonneaux / an', en: 'poults / year' }, label: { fr: 'volume annuel', en: 'annual volume' } },
      { id: 'week', value: 171000, unit: { fr: 'dindonneaux / semaine', en: 'poults / week' }, label: { fr: 'capacité maximale', en: 'maximum capacity' } },
      { id: 'farms', value: 12, unit: { fr: 'fermes', en: 'farms' }, label: { fr: '6 d’élevage, 6 de ponte', en: '6 rearing, 6 laying' } },
      { id: 'people', value: 187, unit: { fr: 'collaborateurs', en: 'employees' }, label: { fr: 'dans la filiale', en: 'in the subsidiary' } },
    ],
    expertise: [
      { title: { fr: 'Génétique', en: 'Genetics' }, body: { fr: 'Partenariat Aviagen Turkeys : lignées B.U.T. Premium et Nicholas Select.', en: 'Aviagen Turkeys partnership: B.U.T. Premium and Nicholas Select lines.' } },
      { title: { fr: 'Reproducteurs', en: 'Breeders' }, body: { fr: 'Conduite des troupeaux importés (élevage puis ponte) et insémination artificielle.', en: 'Imported flock management (rearing then laying) and artificial insemination.' } },
      { title: { fr: 'Suivi sanitaire', en: 'Health monitoring' }, body: { fr: 'Sérologie régulière des lots (MS, MG, MM, ORT) par un cabinet vétérinaire.', en: 'Regular flock serology (MS, MG, MM, ORT) by a veterinary practice.' } },
    ],
    capacity: [
      { label: { fr: 'Fermes', en: 'Farms' }, value: { fr: '12 fermes — 47 952 m²', en: '12 farms — 47,952 m²' }, detail: { fr: '6 d’élevage, 6 de ponte', en: '6 rearing, 6 laying' } },
      { label: { fr: 'Éclosion', en: 'Hatching' }, value: { fr: 'Jusqu’à 171 000 dindonneaux / semaine', en: 'Up to 171,000 poults / week' } },
    ],
    products: [{ id: 'poults', name: { fr: 'Dindonneaux d’un jour', en: 'Day-old turkey poults' }, description: { fr: 'Dinde de chair.', en: 'Meat turkey.' } }],
    sites: [
      { id: 'sudinde-farms', name: { fr: 'Fermes Sudinde', en: 'Sudinde farms' }, city: 'Zitouna · Bouchane · Roda · Sania · Chrifia', region: { fr: '4 régions', en: '4 regions' }, type: { fr: 'Fermes', en: 'Farms' }, coords: { lat: 32.27, lng: -7.95 }, business: 'sudinde', placeholder: true },
    ],
    certifications: [],
    commitments: [
      { title: { fr: 'Biosécurité', en: 'Biosecurity' }, body: { fr: 'Biosécurité stricte des fermes et couvoirs.', en: 'Strict biosecurity on farms and hatcheries.' } },
      { title: { fr: 'Suivi vétérinaire', en: 'Veterinary care' }, body: { fr: 'Suivi vétérinaire et sérologique de chaque lot.', en: 'Veterinary and serological monitoring of every flock.' } },
      { title: { fr: 'Traçabilité', en: 'Traceability' }, body: { fr: 'Du troupeau parental au dindonneau livré.', en: 'From parent flock to delivered poult.' } },
    ],
    suppliesTo: ['maroc-dinde'],
    contact: { email: 'contact@ffh.ma', phone: phoneGroup },
    founded: 2003,
  },
  {
    slug: 'poussins-essaouira',
    name: 'POUSSINS ESSAOUIRA',
    logo: logo('poussins-essaouira', 'POUSSINS ESSAOUIRA'),
    vertical: 'hatchery',
    stage: 'hatchery',
    category: { fr: 'Couvoirs — poulet de chair', en: 'Hatcheries — broiler' },
    statement: { fr: '35 millions de poussins d’un jour par an.', en: '35 million day-old chicks a year.' },
    description: {
      fr: 'Couvoirs de poussins de chair d’un jour à Essaouira et Ben Ahmed.',
      en: 'Day-old broiler chick hatcheries in Essaouira and Ben Ahmed.',
    },
    about: {
      fr: [
        'Depuis 2019, Poussins Essaouira produit des poussins de chair d’un jour, à partir de souches de référence internationale (Ross et Cobb).',
        'Deux couvoirs — Essaouira et Ben Ahmed — et 9 fermes approvisionnent les élevages du Groupe et les éleveurs de la côte atlantique et du nord-est du Royaume.',
      ],
      en: [
        'Since 2019, Poussins Essaouira has produced day-old broiler chicks from internationally recognised strains (Ross and Cobb).',
        'Two hatcheries — Essaouira and Ben Ahmed — and 9 farms supply the Group’s farms and farmers on the Atlantic coast and in the north-east of the Kingdom.',
      ],
    },
    figures: [
      { id: 'chicks', value: 35, suffix: ' M', unit: { fr: 'poussins / an', en: 'chicks / year' }, label: { fr: 'volume annuel', en: 'annual volume' } },
      { id: 'week', value: 700000, unit: { fr: 'poussins / semaine', en: 'chicks / week' }, label: { fr: 'capacité', en: 'capacity' } },
      { id: 'area', value: 59000, unit: { fr: 'm²', en: 'm²' }, label: { fr: '2 couvoirs et 9 fermes', en: '2 hatcheries and 9 farms' } },
      { id: 'people', value: 173, unit: { fr: 'collaborateurs', en: 'employees' }, label: { fr: 'dans la filiale', en: 'in the subsidiary' } },
    ],
    expertise: [
      { title: { fr: 'Souches', en: 'Strains' }, body: { fr: 'Souches de référence internationale avec Ross et Cobb.', en: 'Internationally recognised Ross and Cobb strains.' } },
      { title: { fr: 'Incubation', en: 'Incubation' }, body: { fr: 'Incubation et éclosion à cadence industrielle.', en: 'Industrial-scale incubation and hatching.' } },
    ],
    capacity: [
      { label: { fr: 'Couvoirs', en: 'Hatcheries' }, value: { fr: 'Essaouira 5 000 m² · Ben Ahmed 2 000 m²', en: 'Essaouira 5,000 m² · Ben Ahmed 2,000 m²' } },
      { label: { fr: 'Fermes', en: 'Farms' }, value: { fr: '9 fermes — 59 000 m² au total', en: '9 farms — 59,000 m² in total' } },
      { label: { fr: 'Éclosion', en: 'Hatching' }, value: { fr: '700 000 poussins / semaine', en: '700,000 chicks / week' } },
    ],
    products: [{ id: 'chicks', name: { fr: 'Poussins de chair d’un jour', en: 'Day-old broiler chicks' }, description: { fr: 'Souches Ross et Cobb.', en: 'Ross and Cobb strains.' } }],
    sites: [
      { id: 'pe-essaouira', name: { fr: 'Couvoir d’Essaouira', en: 'Essaouira hatchery' }, city: 'Essaouira', region: { fr: 'Marrakech-Safi', en: 'Marrakech-Safi' }, type: { fr: 'Couvoir', en: 'Hatchery' }, coords: { lat: 31.508, lng: -9.759 }, business: 'poussins-essaouira' },
      { id: 'pe-benahmed', name: { fr: 'Couvoir de Ben Ahmed', en: 'Ben Ahmed hatchery' }, city: 'Ben Ahmed', region: { fr: 'Casablanca-Settat', en: 'Casablanca-Settat' }, type: { fr: 'Couvoir', en: 'Hatchery' }, coords: { lat: 33.07, lng: -7.25 }, business: 'poussins-essaouira' },
    ],
    certifications: [],
    commitments: [
      { title: { fr: 'Biosécurité', en: 'Biosecurity' }, body: { fr: 'Biosécurité stricte des fermes et couvoirs.', en: 'Strict biosecurity on farms and hatcheries.' } },
      { title: { fr: 'Traçabilité', en: 'Traceability' }, body: { fr: 'Traçabilité des lots jusqu’au poussin livré.', en: 'Batch traceability up to the delivered chick.' } },
    ],
    suppliesTo: ['dawajine-soualem'],
    contact: { email: 'contact@ffh.ma', phone: phoneGroup },
    founded: 2019,
  },
  {
    slug: 'sonavic',
    name: 'SONAVIC',
    vertical: 'hatchery',
    stage: 'hatchery',
    category: { fr: 'Couvoirs — poulet de chair', en: 'Hatcheries — broiler' },
    statement: { fr: 'Des poussins de chair d’un jour pour le nord-est du Royaume.', en: 'Day-old broiler chicks for the north-east of the Kingdom.' },
    description: {
      fr: 'Couvoirs de poussins de chair d’un jour.',
      en: 'Day-old broiler chick hatcheries.',
    },
    about: {
      fr: ['Sonavic exploite des couvoirs de poussins de chair d’un jour, positionnés sur la côte atlantique et le nord-est du Royaume. Informations complémentaires à venir.'],
      en: ['Sonavic operates day-old broiler chick hatcheries serving the Atlantic coast and the north-east of the Kingdom. Further information to come.'],
    },
    figures: [],
    expertise: [
      { title: { fr: 'Accouvage', en: 'Hatching' }, body: { fr: 'Incubation et éclosion de poussins de chair d’un jour.', en: 'Incubation and hatching of day-old broiler chicks.' } },
    ],
    capacity: [],
    products: [{ id: 'chicks', name: { fr: 'Poussins de chair d’un jour', en: 'Day-old broiler chicks' }, description: { fr: 'Pour les élevages du Groupe et les éleveurs partenaires.', en: 'For Group and partner farms.' } }],
    sites: [],
    certifications: [],
    commitments: [
      { title: { fr: 'Biosécurité', en: 'Biosecurity' }, body: { fr: 'Biosécurité stricte des couvoirs.', en: 'Strict hatchery biosecurity.' } },
    ],
    suppliesTo: ['dawajine-soualem'],
    contact: { email: 'contact@ffh.ma', phone: phoneGroup },
    placeholder: true,
  },
  {
    slug: 'maroc-dinde',
    name: 'MAROC DINDE',
    logo: logo('maroc-dinde', 'MAROC DINDE'),
    vertical: 'farming',
    stage: 'farming',
    category: { fr: 'Élevage de dinde de chair', en: 'Meat turkey farming' },
    statement: { fr: 'Le premier métier du Groupe, depuis 2001.', en: 'The Group’s first business, since 2001.' },
    description: {
      fr: 'Dinde de chair depuis 2001 : 23 fermes et 2,75 M dindes mises en place par an.',
      en: 'Meat turkeys since 2001: 23 farms and 2.75 M turkeys placed a year.',
    },
    about: {
      fr: [
        'Maroc Dinde, pierre fondatrice du Groupe, élève la dinde de chair depuis le 30 novembre 2001 : dinde lourde, mâles de 18 à 22 kg et femelles d’environ 10 kg, sujets calibrés.',
        'Les dindes sont nourries avec les aliments Sofalim et livrées vivantes aux abattoirs et négociants, au travers d’un réseau de fermes du Groupe et d’éleveurs partenaires.',
      ],
      en: [
        'Maroc Dinde, the Group’s founding stone, has raised meat turkeys since 30 November 2001: heavy turkeys, males of 18 to 22 kg and females of about 10 kg, graded birds.',
        'The turkeys are fed with Sofalim feed and delivered live to slaughterhouses and traders, through a network of Group farms and partner farmers.',
      ],
    },
    figures: [
      { id: 'turkeys', value: 2.75, decimals: 2, suffix: ' M', unit: { fr: 'dindes / an', en: 'turkeys / year' }, label: { fr: 'mises en place', en: 'placed' } },
      { id: 'farms', value: 23, unit: { fr: 'fermes', en: 'farms' }, label: { fr: '222 500 m²', en: '222,500 m²' } },
      { id: 'years', value: 25, unit: { fr: 'ans', en: 'years' }, label: { fr: 'depuis 2001', en: 'since 2001' } },
      { id: 'people', value: 256, unit: { fr: 'collaborateurs', en: 'employees' }, label: { fr: 'dans la filiale', en: 'in the subsidiary' } },
    ],
    expertise: [
      { title: { fr: 'Dinde lourde', en: 'Heavy turkey' }, body: { fr: 'Mâles de 18 à 22 kg, femelles d’environ 10 kg, sujets calibrés.', en: 'Males of 18 to 22 kg, females of about 10 kg, graded birds.' } },
      { title: { fr: 'Nutrition', en: 'Nutrition' }, body: { fr: 'Essais nutritionnels terrain menés avec Sofalim.', en: 'On-farm nutrition trials with Sofalim.' } },
      { title: { fr: 'Bâtiments', en: 'Houses' }, body: { fr: 'Modernisation continue : ventilation, tapis à fientes.', en: 'Continuous modernisation: ventilation, manure belts.' } },
    ],
    capacity: [
      { label: { fr: 'Fermes', en: 'Farms' }, value: { fr: '23 fermes — 222 500 m²', en: '23 farms — 222,500 m²' } },
      { label: { fr: 'Mises en place', en: 'Placements' }, value: { fr: '2,75 M dindes / an', en: '2.75 M turkeys / year' } },
    ],
    products: [{ id: 'turkeys', name: { fr: 'Dinde de chair vive', en: 'Live meat turkeys' }, description: { fr: 'Mâles et femelles, pour abattoirs et marché vif.', en: 'Males and females, for slaughterhouses and the live market.' } }],
    sites: [
      { id: 'md-hq', name: { fr: 'Siège', en: 'Head office' }, city: 'Had Soualem', region: { fr: 'Km 31 Route d’El Jadida, Sahel', en: 'Km 31 El Jadida Road, Sahel' }, type: { fr: 'Siège', en: 'Head office' }, coords: { lat: 33.423, lng: -7.851 }, business: 'maroc-dinde' },
      { id: 'md-benslimane', name: { fr: 'Fermes', en: 'Farms' }, city: 'Benslimane', region: { fr: 'Foukra · Chtouka · Ouled Saïd · Fédalate', en: 'Foukra · Chtouka · Ouled Saïd · Fédalate' }, type: { fr: 'Élevage', en: 'Farms' }, coords: { lat: 33.614, lng: -7.121 }, business: 'maroc-dinde', placeholder: true },
    ],
    certifications: [],
    commitments: [
      { title: { fr: 'Biosécurité', en: 'Biosecurity' }, body: { fr: 'Biosécurité des élevages.', en: 'Farm biosecurity.' } },
      { title: { fr: 'Bien-être animal', en: 'Animal welfare' }, body: { fr: 'Ventilation et litière des bâtiments.', en: 'Ventilation and litter management.' } },
      { title: { fr: 'Nutrition', en: 'Nutrition' }, body: { fr: 'Nutrition optimisée avec Sofalim.', en: 'Nutrition optimised with Sofalim.' } },
    ],
    suppliesTo: ['goldavi'],
    contact: { email: 'contact@ffh.ma', phone: phoneGroup },
    founded: 2001,
  },
  {
    slug: 'dawajine-soualem',
    name: 'DAWAJINE SOUALEM',
    logo: logo('dawajine-soualem', 'DAWAJINE SOUALEM'),
    tagline: { fr: 'L’émergence en élevage de poulet de chair', en: 'Emerging leader in broiler farming' },
    vertical: 'farming',
    stage: 'farming',
    category: { fr: 'Élevage de poulet de chair', en: 'Broiler farming' },
    statement: { fr: 'Le poulet de chair, depuis 2009.', en: 'Broiler chicken, since 2009.' },
    description: {
      fr: 'Poulet de chair depuis 2009 : 9 fermes et 3,1 M poulets par an.',
      en: 'Broilers since 2009: 9 farms and 3.1 M birds a year.',
    },
    about: {
      fr: [
        'Depuis le 7 janvier 2009, Dawajine Soualem élève du poulet de chair standard (≈ 1,7 kg), nourri avec les aliments Sofalim et issu pour l’essentiel des couvoirs du Groupe.',
        'Les volailles sont livrées vivantes à une clientèle nationale d’abattoirs et de négociants.',
      ],
      en: [
        'Since 7 January 2009, Dawajine Soualem has raised standard broilers (≈ 1.7 kg), fed with Sofalim feed and mostly hatched in the Group’s hatcheries.',
        'The birds are delivered live to a national customer base of slaughterhouses and traders.',
      ],
    },
    figures: [
      { id: 'broilers', value: 3.1, decimals: 1, suffix: ' M', unit: { fr: 'poulets / an', en: 'broilers / year' }, label: { fr: 'production', en: 'production' } },
      { id: 'farms', value: 9, unit: { fr: 'fermes', en: 'farms' }, label: { fr: '60 700 m²', en: '60,700 m²' } },
      { id: 'years', value: 17, unit: { fr: 'ans', en: 'years' }, label: { fr: 'depuis 2009', en: 'since 2009' } },
      { id: 'people', value: 80, unit: { fr: 'collaborateurs', en: 'employees' }, label: { fr: 'dans la filiale', en: 'in the subsidiary' } },
    ],
    expertise: [
      { title: { fr: 'Poulet de chair', en: 'Broilers' }, body: { fr: 'Poulet de chair standard (≈ 1,7 kg).', en: 'Standard broiler (≈ 1.7 kg).' } },
      { title: { fr: 'Nutrition', en: 'Nutrition' }, body: { fr: 'Essais nutritionnels terrain menés avec Sofalim.', en: 'On-farm nutrition trials with Sofalim.' } },
    ],
    capacity: [
      { label: { fr: 'Fermes', en: 'Farms' }, value: { fr: '9 fermes — 60 700 m²', en: '9 farms — 60,700 m²' } },
      { label: { fr: 'Production', en: 'Production' }, value: { fr: '3,1 M poulets / an', en: '3.1 M broilers / year' } },
    ],
    products: [{ id: 'broilers', name: { fr: 'Poulet de chair vif', en: 'Live broilers' }, description: { fr: 'Pour abattoirs et négociants.', en: 'For slaughterhouses and traders.' } }],
    sites: [
      { id: 'ds-boulaouane', name: { fr: 'Fermes', en: 'Farms' }, city: 'Boulaouane', region: { fr: 'Boulaouane · Oulad Saïd', en: 'Boulaouane · Oulad Saïd' }, type: { fr: 'Élevage', en: 'Farms' }, coords: { lat: 32.86, lng: -8.06 }, business: 'dawajine-soualem', placeholder: true },
    ],
    certifications: [],
    commitments: [
      { title: { fr: 'Biosécurité', en: 'Biosecurity' }, body: { fr: 'Biosécurité des élevages.', en: 'Farm biosecurity.' } },
      { title: { fr: 'Bien-être animal', en: 'Animal welfare' }, body: { fr: 'Ventilation et litière des bâtiments.', en: 'Ventilation and litter management.' } },
    ],
    suppliesTo: ['goldavi'],
    contact: { email: 'contact@ffh.ma', phone: phoneGroup },
    founded: 2009,
  },
  {
    slug: 'goldavi',
    name: 'GOLDAVI',
    vertical: 'processing',
    stage: 'transformation',
    category: { fr: 'Abattage & transformation', en: 'Slaughter & processing' },
    statement: { fr: 'Fermer la boucle de la filière intégrée.', en: 'Closing the loop of the integrated chain.' },
    description: {
      fr: 'Complexe d’abattage, de découpe et de transformation de volailles, en construction à Had Soualem.',
      en: 'Poultry slaughter, cutting and processing complex, under construction in Had Soualem.',
    },
    about: {
      fr: [
        'Goldavi est l’aval industriel du Groupe : un complexe d’abattage, de découpe et de transformation de volailles (dinde et poulet), aujourd’hui en construction à Had Soualem.',
        'Il transformera les volailles du Groupe en produits frais et élaborés pour le marché marocain. L’agrément sanitaire ONSSA sera requis avant démarrage.',
      ],
      en: [
        'Goldavi is the Group’s industrial downstream: a poultry (turkey and broiler) slaughter, cutting and processing complex, currently under construction in Had Soualem.',
        'It will turn the Group’s birds into fresh and prepared products for the Moroccan market. ONSSA sanitary approval will be required before start-up.',
      ],
    },
    figures: [
      { id: 'turkeys', value: 2000, unit: { fr: 'dindes / h', en: 'turkeys / h' }, label: { fr: 'phase 1', en: 'phase 1' } },
      { id: 'broilers', value: 4000, unit: { fr: 'poulets / h', en: 'broilers / h' }, label: { fr: 'phase 1', en: 'phase 1' } },
      { id: 'area', value: 20000, unit: { fr: 'm²', en: 'm²' }, label: { fr: 'de surface de production', en: 'production area' } },
      { id: 'jobs', value: 579, unit: { fr: 'emplois directs', en: 'direct jobs' }, label: { fr: 'à terme', en: 'at full capacity' } },
    ],
    expertise: [
      { title: { fr: 'Process complet', en: 'Complete process' }, body: { fr: 'Réception des vifs, saignée, échaudage, plumaison, éviscération, refroidissement, découpe, transformation, conditionnement, surgélation.', en: 'Live-bird reception, bleeding, scalding, plucking, evisceration, chilling, cutting, processing, packaging, freezing.' } },
      { title: { fr: 'Approvisionnement intégré', en: 'Integrated supply' }, body: { fr: 'Auprès des élevages du Groupe.', en: 'From the Group’s farms.' } },
      { title: { fr: 'Sous-produits', en: 'By-products' }, body: { fr: 'Unité de valorisation des sous-produits (phase 3).', en: 'By-product recovery unit (phase 3).' } },
    ],
    capacity: [
      { label: { fr: 'Phase 1', en: 'Phase 1' }, value: { fr: '100 t de dindes + 40 t de poulets vifs / jour', en: '100 t of turkeys + 40 t of live broilers / day' }, detail: { fr: '2 000 dindes / h et 4 000 poulets / h', en: '2,000 turkeys / h and 4,000 broilers / h' } },
      { label: { fr: 'Phase 2', en: 'Phase 2' }, value: { fr: '120 t + 80 t / jour', en: '120 t + 80 t / day' }, detail: { fr: '2 500 dindes / h et 8 000 poulets / h', en: '2,500 turkeys / h and 8,000 broilers / h' } },
      { label: { fr: 'Phase 3', en: 'Phase 3' }, value: { fr: 'Valorisation des sous-produits', en: 'By-product recovery' } },
    ],
    products: [
      { id: 'phase1', name: { fr: 'Phase I — démarrage', en: 'Phase I — start-up' }, description: { fr: 'Volailles fraîches, marinés, hachés, saucisses.', en: 'Fresh poultry, marinated, minced, sausages.' } },
      { id: 'phase2', name: { fr: 'Phase II — 2027', en: 'Phase II — 2027' }, description: { fr: 'Charcuterie cuite, plats préparés, panés.', en: 'Cooked cold cuts, ready meals, breaded products.' } },
      { id: 'special', name: { fr: 'Volailles spéciales', en: 'Speciality poultry' }, description: { fr: 'Gamme à préciser.', en: 'Range to be detailed.' } },
    ],
    sites: [
      { id: 'goldavi-site', name: { fr: 'Complexe Goldavi', en: 'Goldavi complex' }, city: 'Had Soualem', region: { fr: 'Aïn Sayarni, Route de Berrechid', en: 'Aïn Sayarni, Berrechid Road' }, type: { fr: 'En construction', en: 'Under construction' }, coords: { lat: 33.4, lng: -7.83 }, business: 'goldavi', placeholder: true },
    ],
    certifications: [],
    commitments: [
      { title: { fr: 'Économie circulaire', en: 'Circular economy' }, body: { fr: 'Valorisation des sous-produits.', en: 'By-product recovery.' } },
      { title: { fr: 'Eau', en: 'Water' }, body: { fr: 'Traitement des eaux usées.', en: 'Wastewater treatment.' } },
      { title: { fr: 'Emploi', en: 'Jobs' }, body: { fr: 'Création d’emplois locaux.', en: 'Local job creation.' } },
    ],
    suppliesTo: ['market'],
    contact: { email: 'contact@ffh.ma' },
    founded: 2015,
  },
]
