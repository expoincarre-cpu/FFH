import type { Person } from './types'

/**
 * PEOPLE — governance as supplied by the group. Biographies and portraits are
 * still to be provided; the page shows initials until portraits arrive.
 */
const role = (fr: string, en: string) => ({ fr, en })

export const people: Person[] = [
  {
    id: 'chairman',
    name: 'Abdelmoula FETTAH',
    position: role('Président Directeur Général', 'Chairman & CEO'),
    department: role('Direction générale', 'Executive Management'),
    body: 'board',
    order: 1,
  },
  {
    id: 'deputy-ceo',
    name: 'Ahmed FETTAH',
    position: role('Directeur Général Adjoint', 'Deputy CEO'),
    department: role('Direction générale', 'Executive Management'),
    body: 'executive',
    order: 2,
  },
  {
    id: 'vice-president',
    name: 'Driss FETTAH',
    position: role('Vice Président', 'Executive Vice President'),
    department: role('Direction générale', 'Executive Management'),
    body: 'executive',
    order: 3,
  },
]
