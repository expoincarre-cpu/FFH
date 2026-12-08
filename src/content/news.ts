import type { Article } from './types'

/**
 * NEWS — launch topics proposed in the client spreadsheet. Texts are short
 * drafts (`placeholder: true`) to be completed with the communication team.
 */
export const articles: Article[] = [
  {
    slug: { fr: 'nouvelle-identite-ffh', en: 'new-ffh-identity' },
    title: {
      fr: 'FFH dévoile sa nouvelle identité visuelle et lance son site',
      en: 'FFH unveils its new visual identity and launches its website',
    },
    excerpt: {
      fr: 'Une nouvelle identité et un nouveau site pour présenter le Groupe et sa filière avicole intégrée.',
      en: 'A new identity and a new website to present the Group and its integrated poultry chain.',
    },
    category: 'corporate',
    date: '2026-12-08',
    author: 'FFH',
    readingTime: 3,
    featured: true,
    content: {
      fr: [
        'Fettah Financial Holding adopte une nouvelle identité visuelle et lance son site institutionnel.',
        'Le site présente le Groupe, sa gouvernance et son écosystème : nutrition animale, accouvage, élevage, abattage et transformation.',
      ],
      en: [
        'Fettah Financial Holding adopts a new visual identity and launches its corporate website.',
        'The website presents the Group, its governance and its ecosystem: animal nutrition, hatching, farming, slaughter and processing.',
      ],
    },
    placeholder: true,
  },
  {
    slug: { fr: 'goldavi-avancement-chantier', en: 'goldavi-construction-progress' },
    title: {
      fr: 'Goldavi : point d’avancement du chantier',
      en: 'Goldavi: construction progress update',
    },
    excerpt: {
      fr: 'Le complexe d’abattage et de transformation de Had Soualem prend forme. Reportage vidéo à venir.',
      en: 'The Had Soualem slaughter and processing complex is taking shape. Video report coming soon.',
    },
    category: 'announcement',
    date: '2026-11-20',
    author: 'Goldavi',
    readingTime: 3,
    stage: 'transformation',
    business: 'goldavi',
    content: {
      fr: [
        'Le complexe Goldavi, à Aïn Sayarni sur la route de Berrechid, fermera la boucle de la filière intégrée du Groupe.',
        'La phase I prévoit une capacité de 2 000 dindes et 4 000 poulets par heure, avant une phase II en 2027.',
      ],
      en: [
        'The Goldavi complex, in Aïn Sayarni on the Berrechid road, will close the loop of the Group’s integrated chain.',
        'Phase I is designed for 2,000 turkeys and 4,000 broilers per hour, ahead of a phase II in 2027.',
      ],
    },
    placeholder: true,
  },
  {
    slug: { fr: 'sofahorse-salon-du-cheval', en: 'sofahorse-horse-show' },
    title: {
      fr: 'Sofahorse au Salon du Cheval d’El Jadida',
      en: 'Sofahorse at the El Jadida Horse Show',
    },
    excerpt: {
      fr: 'Sofalim présente sa gamme d’aliments équins Sofahorse sur son stand.',
      en: 'Sofalim presents its Sofahorse equine feed range on its stand.',
    },
    category: 'event',
    date: '2026-10-15',
    author: 'Sofalim',
    readingTime: 2,
    stage: 'nutrition',
    business: 'sofalim',
    content: {
      fr: ['Sur le stand Sofalim, la gamme Sofahorse : Breeding, Energy+, Sport Mix, Tbourida, Sport, Étalon, Jument & Poulain et Entretien.'],
      en: ['On the Sofalim stand, the Sofahorse range: Breeding, Energy+, Sport Mix, Tbourida, Sport, Stallion, Mare & Foal and Maintenance.'],
    },
    placeholder: true,
  },
  {
    slug: { fr: 'visite-aviagen-sudinde', en: 'aviagen-visit-sudinde' },
    title: {
      fr: 'Partenariat génétique : visite technique d’Aviagen chez Sudinde',
      en: 'Genetic partnership: Aviagen technical visit at Sudinde',
    },
    excerpt: {
      fr: 'En août 2026, les équipes d’Aviagen Turkeys ont rendu visite à Sudinde.',
      en: 'In August 2026, the Aviagen Turkeys teams visited Sudinde.',
    },
    category: 'achievement',
    date: '2026-08-20',
    author: 'Sudinde',
    readingTime: 2,
    stage: 'hatchery',
    business: 'sudinde',
    content: {
      fr: ['Sudinde travaille en partenariat génétique avec Aviagen Turkeys, sur les lignées B.U.T. Premium et Nicholas Select.'],
      en: ['Sudinde works in genetic partnership with Aviagen Turkeys on the B.U.T. Premium and Nicholas Select lines.'],
    },
    placeholder: true,
  },
]
