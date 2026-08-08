export const business = {
  name: 'Coastline Landscaping',
  phone: '(555) 271-8420',
  phoneHref: 'tel:+15552718420',
  email: 'info@coastlinelandscaping.com',
  founded: 2003,
  serviceArea:
    'Serving Coastline County and surrounding areas within a 25-mile radius',
  address: '412 Harbor Mill Road, Coastline, CA 93940',
  hours: [
    { days: 'Monday – Friday', time: '7:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 1:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
}

export const yearsInBusiness = new Date().getFullYear() - business.founded
