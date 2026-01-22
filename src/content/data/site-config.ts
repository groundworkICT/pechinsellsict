// Site configuration for Pechin Group ICT

export const siteConfig = {
  businessName: 'Pechin Group ICT',
  brokerage: 'Heritage 1st Realty',
  tagline: 'Real estate decisions, made with clarity and care.',

  contact: {
    phoneDirect: '(316) 308-4623',
    phoneOffice: '(316) 295-0681',
    email: 'team@pechinsellsict.com',
  },

  address: {
    street: '5025 E Kellogg Dr',
    city: 'Wichita',
    state: 'KS',
    zip: '67218',
    formatted: '5025 E Kellogg Dr, Wichita, KS 67218',
  },

  licenses: ['246979', '243829'],

  serviceArea: 'Wichita and surrounding communities',

  // Geo-targeting for SEO
  geo: {
    primaryCity: 'Wichita',
    state: 'Kansas',
    stateAbbrev: 'KS',
    county: 'Sedgwick County',
    metro: 'Wichita Metropolitan Area',
    serviceAreas: [
      'Wichita',
      'Derby',
      'Andover',
      'Goddard',
      'Maize',
      'Haysville',
      'Park City',
      'Bel Aire',
      'Kechi',
      'Valley Center',
      'Cheney',
      'Mulvane',
      'Rose Hill',
      'Eastborough',
      'Clearwater',
    ],
    neighborhoods: [
      'College Hill',
      'Riverside',
      'Delano',
      'Old Town',
      'Crown Heights',
      'Eastborough',
      'Bradley Fair',
    ],
    coordinates: {
      lat: 37.6872,
      lng: -97.3301,
    },
  },

  team: {
    members: [
      {
        name: 'Asa Pechin',
        role: 'Realtor',
        image: '/images/team/asa.jpg',
      },
      {
        name: 'Brittanie Pechin',
        role: 'Realtor',
        image: '/images/team/brittanie.jpg',
      },
    ],
    description: 'We are Asa and Brittanie Pechin, a husband-and-wife real estate team with Pechin Group ICT at Heritage 1st Realty. We work with buyers, sellers, and investors across Wichita and the surrounding communities.',
  },

  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    google: '',
  },

  url: 'https://pechinsellsict.com',

  seo: {
    defaultTitle: 'Pechin Group ICT | Wichita Real Estate Agents',
    defaultDescription: 'Wichita real estate agents helping buyers, sellers, and investors across Sedgwick County. Clear guidance, strong advocacy, no pressure. Serving Wichita, Derby, Andover, and surrounding Kansas communities.',
    defaultOgImage: '/images/og-default.jpg',
    keywords: [
      'Wichita real estate',
      'Wichita realtor',
      'Wichita real estate agent',
      'homes for sale Wichita KS',
      'buy home Wichita',
      'sell home Wichita',
      'Derby KS real estate',
      'Andover KS real estate',
      'Sedgwick County realtor',
      'Kansas real estate',
    ],
  },
};

export type SiteConfig = typeof siteConfig;
