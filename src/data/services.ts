import type { ImageKey } from '../assets/images'

export type ServiceId = 'lawn-care' | 'hardscaping' | 'irrigation' | 'cleanup'

export interface Service {
  id: ServiceId
  title: string
  summary: string
  description: string
  bullets: string[]
  image: ImageKey
  alt: string
}

export const services: Service[] = [
  {
    id: 'lawn-care',
    title: 'Lawn Care',
    summary: 'Mowing, edging, fertilization, and season-long maintenance.',
    description:
      'Consistent, scheduled lawn maintenance that keeps your property looking sharp year-round. We tailor a mowing and fertilization program to your soil, grass type, and local climate.',
    bullets: [
      'Weekly or bi-weekly mowing and edging',
      'Fertilization and weed control programs',
      'Aeration and overseeding',
      'Seasonal clean-up and winterization',
    ],
    image: 'trimmerAction',
    alt: 'Crew member using a string trimmer to edge a lawn',
  },
  {
    id: 'hardscaping',
    title: 'Hardscaping',
    summary: 'Patios, retaining walls, walkways, and outdoor living spaces.',
    description:
      'From paver patios to retaining walls, we design and build durable hardscape features that hold up to weather and daily use while adding real value to your property.',
    bullets: [
      'Paver and natural stone patios',
      'Retaining and seat walls',
      'Walkways and driveway borders',
      'Fire pits and outdoor kitchens',
    ],
    image: 'pavedGardenPath',
    alt: 'Paver garden walkway bordered by ornamental grasses',
  },
  {
    id: 'irrigation',
    title: 'Irrigation',
    summary: 'System design, installation, repair, and seasonal start-up.',
    description:
      'Properly designed irrigation saves water and keeps your landscape healthy. We install, repair, and maintain sprinkler and drip systems for residential and commercial properties.',
    bullets: [
      'New system design and installation',
      'Repairs, valve and head replacement',
      'Spring start-up and fall winterization',
      'Smart controller upgrades',
    ],
    image: 'irrigationTrench',
    alt: 'Crew digging a trench in a lawn for an irrigation line',
  },
  {
    id: 'cleanup',
    title: 'Property Cleanup',
    summary: 'Seasonal cleanup, debris removal, and lot maintenance.',
    description:
      'Spring and fall cleanups, storm debris removal, and general lot maintenance to keep your property safe, tidy, and ready for the season ahead.',
    bullets: [
      'Spring and fall leaf and debris removal',
      'Bed edging and mulch refresh',
      'Storm damage cleanup',
      'Vacant lot and construction cleanup',
    ],
    image: 'hedgeTrimming',
    alt: 'Crew member trimming an overgrown hedge with manual shears',
  },
]
