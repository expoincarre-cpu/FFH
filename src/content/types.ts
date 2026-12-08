import type { Localized } from '@/i18n/config'

/**
 * CMS content model.
 *
 * These types are the contract between the presentation layer and whatever
 * headless CMS backs the site (Sanity, Strapi, Contentful, Payload…).
 * Components only consume these shapes through `src/lib/cms.ts`, never the raw
 * seed files, so swapping the data source does not touch any component.
 *
 * Every user-facing string is `Localized` (fr/en). Media fields are optional:
 * when absent, the UI renders an art-directed placeholder instead of a stock photo.
 */

export type StageId = 'nutrition' | 'hatchery' | 'farming' | 'transformation' | 'food'

export type Media = {
  src: string
  alt: Localized
  width?: number
  height?: number
  /** Optional looping video (hero / large visuals). */
  video?: string
}

export type Figure = {
  id: string
  /** Numeric value used by counters. */
  value: number
  prefix?: string
  suffix?: string
  /** Decimal places shown by the counter. */
  decimals?: number
  unit: Localized
  label: Localized
  /** `true` until validated by the client — surfaced in the CMS, not on the site. */
  placeholder?: boolean
}

export type GeoPoint = { lat: number; lng: number }

export type Site = {
  id: string
  name: Localized
  city: string
  region: Localized
  type: Localized
  coords: GeoPoint
  business?: string
  placeholder?: boolean
}

/* ------------------------------------------------------------------ GROUP */

export type Stage = {
  id: StageId
  index: number
  name: Localized
  verb: Localized
  description: Localized
  /** Visual keywords rendered as industrial labels. */
  keywords: Localized<string[]>
  metric: Figure
  /** Accent used by the 3D scene and the UI while the stage is active. */
  color: string
}

export type StoryChapter = {
  id: string
  period: string
  title: Localized
  heading: Localized
  body: Localized
  media?: Media
  stage?: StageId
}

export type Value = { id: string; title: Localized; body: Localized }

export type Leader = {
  name: string
  title: Localized
  portrait?: Media
  /** The leader's word, as paragraphs. */
  message: Localized<string[]>
  placeholder?: boolean
}

export type Commitment = { id: string; title: Localized; body: Localized }

export type Group = {
  name: string
  legalName: string
  signature: Localized
  /** "Le Groupe" presentation paragraphs. */
  about: Localized<string[]>
  ambition: Localized
  /** The integrated model: lead, links of the chain and its benefits. */
  model: { lead: Localized; steps: { title: Localized; text: Localized }[]; benefits: Localized<string[]> }
  commitments: Commitment[]
  chairman: Leader
  vision: Localized
  mission: Localized
  values: Value[]
  figures: Figure[]
  story: StoryChapter[]
  headquarters: {
    address: Localized
    city: string
    phone: string
    email: string
    coords: GeoPoint
  }
  social: { label: string; url: string }[]
}

/* -------------------------------------------------------------- EXPERTISE */

/** Top-level domain (e.g. Poultry & Agro-industry). New domains can be added. */
export type Domain = {
  id: string
  name: Localized
  description: Localized
  verticals: string[]
}

/** A business line (vertical) within a domain. Maps to one or more stages. */
/** A business line (activity) — has its own landing page under the ecosystem. */
export type Vertical = {
  id: string
  slug: Localized
  name: Localized
  description: Localized
  /** Longer introduction for the activity landing page. */
  intro: Localized
  /** What this activity hands on to the next link of the chain. */
  output?: Localized
  image?: Media
  stages: StageId[]
  order: number
  /** Activity landing page details, as supplied by the group. */
  details?: ActivityDetails
}

export type ActivityDetails = {
  /** Headline facts: experience, revenue, volumes, workforce, coverage… */
  facts: { label: Localized; value: Localized }[]
  expertise: Localized<string[]>
  products: Localized<string[]>
  capacity: Localized<string[]>
  sites: Localized<string[]>
  certifications: Localized
  commitments: Localized<string[]>
  phone?: string
  email?: string
  /** Commercial calls to action. */
  ctas: Localized<string[]>
}

export type Capacity = { label: Localized; value: Localized; detail?: Localized }

export type Product = { id: string; name: Localized; description: Localized; media?: Media }

export type Business = {
  slug: string
  name: string
  vertical: string
  /** Position in the integrated poultry chain; absent for diversification businesses. */
  stage?: StageId
  /** Accent colour when the business sits outside the chain. */
  accent?: string
  /** Signature as written on the company logo. */
  tagline?: Localized
  category: Localized
  statement: Localized
  description: Localized
  about: Localized<string[]>
  hero?: Media
  /** Original-colour logo, plus an all-white version for dark and photographic grounds. */
  logo?: Media & { onDark?: string }
  figures: Figure[]
  expertise: { title: Localized; body: Localized }[]
  capacity: Capacity[]
  products: Product[]
  sites: Site[]
  certifications: { name: string; scope: Localized }[]
  commitments: { title: Localized; body: Localized }[]
  /** Downstream companies (or 'market') in the integrated chain. */
  suppliesTo: string[]
  contact: { email: string; phone?: string }
  founded?: number
  placeholder?: boolean
}

/* ------------------------------------------------------------------- NEWS */

export type NewsCategory = 'corporate' | 'announcement' | 'achievement' | 'event' | 'publication'

export type Article = {
  slug: Localized
  title: Localized
  excerpt: Localized
  category: NewsCategory
  date: string
  author: string
  readingTime: number
  image?: Media
  stage?: StageId
  business?: string
  featured?: boolean
  /** Rich text as paragraphs; a CMS would provide portable text / blocks. */
  content: Localized<string[]>
  placeholder?: boolean
}

/* ----------------------------------------------------------------- PEOPLE */

export type Person = {
  id: string
  name: string
  position: Localized
  department: Localized
  biography?: Localized
  portrait?: Media
  body: 'board' | 'executive' | 'management'
  order: number
  placeholder?: boolean
}
