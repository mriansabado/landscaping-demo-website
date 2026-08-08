import type { ImageKey } from '../assets/images'
import type { ServiceId } from './services'

export interface GalleryItem {
  id: string
  title: string
  location: string
  category: ServiceId
  image: ImageKey
  alt: string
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
    image: 'trimmerAction',
    alt: 'Crew member using a string trimmer along a lawn edge',
  },
  {
    id: 'g2',
    title: 'Paver Patio Install',
    location: 'Sandpiper Lane',
    category: 'hardscaping',
    image: 'pavedGardenPath',
    alt: 'Newly installed paver garden path lined with ornamental grasses',
  },
  {
    id: 'g3',
    title: 'Drip Irrigation Retrofit',
    location: 'Coastline Business Park',
    category: 'irrigation',
    image: 'irrigationTrench',
    alt: 'Crew digging a trench for an irrigation line install',
  },
  {
    id: 'g4',
    title: 'Retaining Wall Rebuild',
    location: 'Bluff Road Property',
    category: 'hardscaping',
    image: 'parkBoardwalk',
    alt: 'Landscaped walkway with built hardscape features and plantings',
  },
  {
    id: 'g5',
    title: 'Fall Cleanup & Mulch',
    location: 'Cedar Grove HOA',
    category: 'cleanup',
    image: 'hedgeTrimming',
    alt: 'Crew member trimming a hedge with manual shears',
  },
  {
    id: 'g6',
    title: 'Fertilization Program',
    location: 'Marina District Office Park',
    category: 'lawn-care',
    image: 'waterfrontLawn',
    alt: 'Lush, healthy green lawn along a waterfront paver walkway',
  },
  {
    id: 'g7',
    title: 'Sprinkler System Install',
    location: 'Oakhurst Family Home',
    category: 'irrigation',
    image: 'courtyardLandscape',
    alt: 'Well-irrigated landscaped courtyard with healthy plantings',
  },
  {
    id: 'g8',
    title: 'Storm Debris Removal',
    location: 'Coastline Municipal Lot',
    category: 'cleanup',
    image: 'overgrownCleanup',
    alt: 'Crew clearing overgrown brush and debris along a roadside',
  },
]
