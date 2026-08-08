import type { ServiceId } from './services'

export interface GalleryItem {
  id: string
  title: string
  location: string
  category: ServiceId
  tone: 'green' | 'stone' | 'sage' | 'rust'
}

export const galleryFilters: { id: 'all' | ServiceId; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'lawn-care', label: 'Lawn Care' },
  { id: 'hardscaping', label: 'Hardscaping' },
  { id: 'irrigation', label: 'Irrigation' },
  { id: 'cleanup', label: 'Cleanup' },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Weekly Mowing Program',
    location: 'Harborview Residence',
    category: 'lawn-care',
    tone: 'green',
  },
  {
    id: 'g2',
    title: 'Paver Patio Install',
    location: 'Sandpiper Lane',
    category: 'hardscaping',
    tone: 'stone',
  },
  {
    id: 'g3',
    title: 'Drip Irrigation Retrofit',
    location: 'Coastline Business Park',
    category: 'irrigation',
    tone: 'sage',
  },
  {
    id: 'g4',
    title: 'Retaining Wall Rebuild',
    location: 'Bluff Road Property',
    category: 'hardscaping',
    tone: 'rust',
  },
  {
    id: 'g5',
    title: 'Fall Cleanup & Mulch',
    location: 'Cedar Grove HOA',
    category: 'cleanup',
    tone: 'green',
  },
  {
    id: 'g6',
    title: 'Fertilization Program',
    location: 'Marina District Office Park',
    category: 'lawn-care',
    tone: 'sage',
  },
  {
    id: 'g7',
    title: 'Sprinkler System Install',
    location: 'Oakhurst Family Home',
    category: 'irrigation',
    tone: 'stone',
  },
  {
    id: 'g8',
    title: 'Storm Debris Removal',
    location: 'Coastline Municipal Lot',
    category: 'cleanup',
    tone: 'rust',
  },
]
