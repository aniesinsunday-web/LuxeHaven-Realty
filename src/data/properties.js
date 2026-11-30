export const COMPANY = {
  name: 'LuxeHaven Homes',
  location: 'Port Harcourt, Rivers State, Nigeria',
  tagline: 'Find a Home You Love in Port Harcourt',
  phone: '+234 803 555 0199',
  whatsappNumber: '2348035550199',
  email: 'hello@luxehaven.ng',
  office: 'No. 12 Peter Odili Road, Trans Amadi, Port Harcourt',
  rcNumber: 'RC 1823456',
  heroImage:
    'https://images.unsplash.com/photo-1745761320791-5ae142edee8c?auto=format&fit=crop&w=1920&q=85',
}

export const AGENTS = [
  {
    id: 'chiamaka-obi',
    name: 'Chiamaka Obi',
    role: 'Head Agent',
    phone: '+234 803 555 0199',
    whatsappNumber: '2348035550199',
    email: 'hello@luxehaven.ng',
    bio: 'Over 9 years guiding Port Harcourt families and diaspora investors through verified GRA and Peter Odili acquisitions.',
    specialties: ['Luxury Sales', 'GRA Phase 2', 'Property Management'],
    photo:
      'https://images.unsplash.com/photo-1653669486397-b802144ae64a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tunde-bakare',
    name: 'Tunde Bakare',
    role: 'Sales Lead',
    phone: '+234 806 555 0142',
    whatsappNumber: '2348065550142',
    email: 'hello@luxehaven.ng',
    bio: 'Specialist in detached duplexes, bungalows, and titled land plots across Peter Odili, Eliozu, Mgbuoba, and Iriebe.',
    specialties: ['Duplex Sales', 'Land Acquisition', 'Title Verification'],
    photo:
      'https://images.unsplash.com/photo-1616805765352-beedbad46b2a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'blessing-eze',
    name: 'Blessing Eze',
    role: 'Rentals Lead',
    phone: '+234 809 555 0175',
    whatsappNumber: '2348095550175',
    email: 'hello@luxehaven.ng',
    bio: 'Fast, transparent apartment placements and executive shortlets with zero hidden fees and same-week move-in.',
    specialties: ['Annual Rentals', 'Executive Shortlets', 'Tenant Screening'],
    photo:
      'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&w=800&q=80',
  },
]

export const AGENT_BY_NAME = Object.fromEntries(
  AGENTS.map((agent) => [agent.name, agent]),
)

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'LuxeHaven Homes found me a flat in GRA in 3 days. No stress, no fake listings.',
    author: 'Amaka N.',
    location: 'GRA',
    dealType: '3-Bed Rental',
    rating: 5,
    photo:
      'https://images.unsplash.com/photo-1508002366005-75a695ee2d17?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    quote:
      'I booked inspection on WhatsApp and moved in the same week. Very professional.',
    author: 'Ibrahim M.',
    location: 'Ada George',
    dealType: '2-Bed Rental',
    rating: 5,
    photo:
      'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    quote:
      'They helped me sell my duplex in Peter Odili at a good price. I recommend them.',
    author: 'Mrs. Johnson',
    location: 'Trans Amadi',
    dealType: 'Duplex Sale',
    rating: 5,
    photo:
      'https://images.unsplash.com/photo-1507152927179-bc4ebfef7103?auto=format&fit=crop&w=300&q=80',
  },
]

export const SERVICES = [
  {
    id: 'Rent',
    title: 'Rentals',
    description:
      'Verified flats, self-contains, and family apartments across Port Harcourt with transparent annual rent terms.',
    actionLabel: 'Browse Rentals',
    filterType: 'Rent',
  },
  {
    id: 'Sale',
    title: 'Sales',
    description:
      'Title-verified duplexes, bungalows, and dry land plots in high-appreciation Rivers State neighborhoods.',
    actionLabel: 'Browse Properties for Sale',
    filterType: 'Sale',
  },
  {
    id: 'Shortlet',
    title: 'Shortlets',
    description:
      'Serviced, tastefully furnished studios and apartments with 24/7 power for business trips and getaways.',
    actionLabel: 'View Shortlets',
    filterType: 'Shortlet',
  },
  {
    id: 'Management',
    title: 'Property Management',
    description:
      'End-to-end tenant vetting, rent collection, facility upkeep, and annual reporting for local and diaspora landlords.',
    actionLabel: 'Enquire About Management',
    filterType: null,
  },
]

export const PROPERTIES = [
  {
    id: 1,
    title: '3-Bed Flat, GRA Phase 2',
    location: 'GRA Phase 2',
    priceDisplay: '₦2,500,000/year',
    priceValue: 2500000,
    type: 'Rent',
    beds: 3,
    baths: 3,
    isLand: false,
    status: 'Available',
    size: '185 sqm',
    agentName: 'Chiamaka Obi',
    image:
      'https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1786961892882-55457325d677?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1793891703831-3aea75f28aed?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Spacious executive 3-bedroom flat located on a quiet, tarred close in the heart of New GRA Phase 2. Enjoy generously sized en-suite rooms, modern POP ceilings with recessed LED lighting, glossy ceramic tiles, and steady federal light. Ideal for professionals and families seeking top-tier security close to restaurants and business hubs.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 2,
    title: '4-Bed Duplex, Peter Odili Road',
    location: 'Peter Odili Road',
    priceDisplay: '₦150,000,000',
    priceValue: 150000000,
    type: 'Sale',
    beds: 4,
    baths: 5,
    isLand: false,
    status: 'Available',
    size: '450 sqm',
    agentName: 'Chiamaka Obi',
    image:
      'https://images.unsplash.com/photo-1762811054947-605b20298615?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1762811054947-605b20298615?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1780257562963-3389a4105371?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Contemporary 4-bedroom luxury duplex situated inside a prestigious gated estate off Peter Odili Road. Features double-volume living areas with POP spotlights, a fully fitted kitchen, stamped concrete compound, and 24-hour uniformed estate security. Comes with verified Deed of Conveyance and immediate vacant possession.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 3,
    title: '2-Bed Flat, Ada George',
    location: 'Ada George',
    priceDisplay: '₦1,200,000/year',
    priceValue: 1200000,
    type: 'Rent',
    beds: 2,
    baths: 2,
    isLand: false,
    status: 'Available',
    size: '120 sqm',
    agentName: 'Blessing Eze',
    image:
      'https://images.unsplash.com/photo-1786961892882-55457325d677?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1786961892882-55457325d677?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1778166166324-550d324133ea?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Newly renovated 2-bedroom apartment off Ada George Road with quick access to supermarkets, schools, and major transport routes. Both bedrooms are en-suite with fitted wardrobes, neatly finished Spanish floor tiles, POP ceiling fans, and constant borehole water supply. Set in a calm, fenced compound with dedicated car parking.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 4,
    title: 'Self-Contain, Rumuola',
    location: 'Rumuola',
    priceDisplay: '₦650,000/year',
    priceValue: 650000,
    type: 'Rent',
    beds: 1,
    baths: 1,
    isLand: false,
    status: 'Available',
    size: '45 sqm',
    agentName: 'Blessing Eze',
    image:
      'https://images.unsplash.com/photo-1702014859878-5d4743176d28?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1702014859878-5d4743176d28?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1793891703831-3aea75f28aed?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Clean, well-ventilated self-contain apartment strategically located minutes from Rumuola Flyover and GRA junction. Designed for young professionals and students who value accessibility, prepaid metering, neat tiled floors, and reliable running water. Secure gated compound with a peaceful neighborhood vibe.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 5,
    title: '5-Bed Detached Duplex, Eliozu',
    location: 'Eliozu',
    priceDisplay: '₦180,000,000',
    priceValue: 180000000,
    type: 'Sale',
    beds: 5,
    baths: 6,
    isLand: false,
    status: 'Available',
    size: '600 sqm',
    agentName: 'Tunde Bakare',
    image:
      'https://images.unsplash.com/photo-1757361652977-218a1173e8d6?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1757361652977-218a1173e8d6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1780257562963-3389a4105371?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1757924461488-ef9ad0670978?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1766603636774-5f328e0da870?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Architectural masterpiece sitting on a generous tropical plot in a serene, fully tarred estate in Eliozu. Boasts 5 en-suite bedrooms, two family lounges with POP cove lighting, marble tiled floors, a chef-ready kitchen, security gatehouse, and parking for up to 5 SUVs. Perfect for discerning homeowners seeking prestige and long-term value.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 6,
    title: '3-Bed Flat, Trans Amadi',
    location: 'Trans Amadi',
    priceDisplay: '₦1,800,000/year',
    priceValue: 1800000,
    type: 'Rent',
    beds: 3,
    baths: 3,
    isLand: false,
    status: 'Rented',
    size: '165 sqm',
    agentName: 'Blessing Eze',
    image:
      'https://images.unsplash.com/photo-1704040686413-2c607dbd2f06?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1704040686413-2c607dbd2f06?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1778166166309-d61053ea331c?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Well-maintained 3-bedroom corporate flat within minutes of Trans Amadi Industrial Layout and Peter Odili Road. Offers bright living spaces with recessed POP ceilings, modern kitchen cabinetry, dependable estate power, and round-the-clock security. Currently rented — contact our Rentals Lead for similar upcoming units in Trans Amadi.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 7,
    title: 'Studio Apartment, Woji (Shortlet)',
    location: 'Woji',
    priceDisplay: '₦45,000/night',
    priceValue: 45000,
    type: 'Shortlet',
    beds: 1,
    baths: 1,
    isLand: false,
    status: 'Available',
    size: '55 sqm',
    agentName: 'Blessing Eze',
    image:
      'https://images.unsplash.com/photo-1757924461488-ef9ad0670978?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1757924461488-ef9ad0670978?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1702014859878-5d4743176d28?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Tastefully furnished luxury studio shortlet in a quiet Woji estate, tailored for visiting executives and weekend stays. Comes complete with POP mood lighting, 24/7 inverter and generator backup, high-speed Wi-Fi, smart TV, and a stocked kitchenette. Easy check-in via WhatsApp with secure on-site parking.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 8,
    title: '4-Bed Semi-Detached, Mgbuoba',
    location: 'Mgbuoba',
    priceDisplay: '₦95,000,000',
    priceValue: 95000000,
    type: 'Sale',
    beds: 4,
    baths: 4,
    isLand: false,
    status: 'Available',
    size: '350 sqm',
    agentName: 'Tunde Bakare',
    image:
      'https://images.unsplash.com/photo-1776500588108-1e059459f14c?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1776500588108-1e059459f14c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1778166166324-550d324133ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1786961892882-55457325d677?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Brand-new 4-bedroom semi-detached duplex nestled in a palm-lined, paved residential estate in Mgbuoba. Built with quality finishing throughout, featuring spacious en-suite bedrooms, POP spotlights, interlocked compound, and clean treated water. Flexible milestone payment plans are available for serious buyers.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 9,
    title: '2-Bed Flat, Eliozu',
    location: 'Eliozu',
    priceDisplay: '₦950,000/year',
    priceValue: 950000,
    type: 'Rent',
    beds: 2,
    baths: 2,
    isLand: false,
    status: 'Available',
    size: '115 sqm',
    agentName: 'Blessing Eze',
    image:
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1778166166309-d61053ea331c?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Affordable, modern 2-bedroom flat in a serene, flood-free street in Eliozu with quick link roads to Airport Road and Rukpokwu. Features glossy marble floor tiles, sleek fitted kitchen cabinets, POP ceiling lighting, and reliable borehole water. Great value for couples or small families.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 10,
    title: '3-Bed Bungalow, Rumuigbo',
    location: 'Rumuigbo',
    priceDisplay: '₦75,000,000',
    priceValue: 75000000,
    type: 'Sale',
    beds: 3,
    baths: 3,
    isLand: false,
    status: 'Available',
    size: '465 sqm',
    agentName: 'Tunde Bakare',
    image:
      'https://images.unsplash.com/photo-1779813377622-df4c5a982230?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1779813377622-df4c5a982230?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1766603636774-5f328e0da870?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1786961892882-55457325d677?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Solidly built 3-bedroom detached bungalow sitting on a full fenced plot with lush tropical greenery in a well-established neighborhood of Rumuigbo. Features a spacious living and dining zone with POP finish, all rooms en-suite, borehole with overhead tank, and ample paved yard space. Clear documentation ready for seamless transfer.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 11,
    title: '1-Bed Flat, Peter Odili Road',
    location: 'Peter Odili Road',
    priceDisplay: '₦1,000,000/year',
    priceValue: 1000000,
    type: 'Rent',
    beds: 1,
    baths: 1,
    isLand: false,
    status: 'Available',
    size: '75 sqm',
    agentName: 'Chiamaka Obi',
    image:
      'https://images.unsplash.com/photo-1780257562963-3389a4105371?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1780257562963-3389a4105371?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1793891703831-3aea75f28aed?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Stylish 1-bedroom mini-flat with separate parlor, guest toilet, POP recessed lighting, and fitted kitchen right off Peter Odili Road. Located in a tidy gated block enjoying steady power supply, clean water, and paved estate roads. Ideal for oil-and-gas staff or young executives working around Trans Amadi.',
    features: ['POP', 'Tiles', 'Water', 'Security', 'Parking'],
  },
  {
    id: 12,
    title: 'Full Plot of Land, Iriebe',
    location: 'Iriebe',
    priceDisplay: '₦25,000,000',
    priceValue: 25000000,
    type: 'Sale',
    beds: 0,
    baths: 0,
    isLand: true,
    status: 'Available',
    size: '465 sqm (1 Plot)',
    agentName: 'Tunde Bakare',
    image:
      'https://images.unsplash.com/photo-1677137263546-8695fb895a9d?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1677137263546-8695fb895a9d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1758614312118-4f7cd900ab26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1561352335-f8a297b7d29e?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      '100% table-dry full plot of tropical land in a fast-growing, built-up residential corridor of Iriebe with direct access to the East-West Road. Free from encumbrances or community dispute, backed by a registered Survey Plan and Deed of Conveyance. Ready for immediate residential or rental-block development.',
    features: ['Security', 'Water', 'Parking', 'Dry Land', 'Survey & Deed'],
  },
]

export const LOCATIONS = Array.from(
  new Set(PROPERTIES.map((property) => property.location)),
).sort()

export const PRICE_RANGES = [
  { value: 'all', label: 'Any Price' },
  { value: 'under-1m', label: 'Under ₦1,000,000' },
  { value: '1m-3m', label: '₦1M – ₦3M (Rent)' },
  { value: '20m-100m', label: '₦20M – ₦100M (Sale)' },
  { value: 'over-100m', label: 'Above ₦100M (Sale)' },
]

export const BED_OPTIONS = [
  { value: 'all', label: 'Any Beds' },
  { value: '1', label: '1+ Bed' },
  { value: '2', label: '2+ Beds' },
  { value: '3', label: '3+ Beds' },
  { value: '4', label: '4+ Beds' },
  { value: '5', label: '5 Beds' },
  { value: 'land', label: 'Land Only' },
]

export function matchesPriceRange(priceValue, range) {
  switch (range) {
    case 'under-1m':
      return priceValue < 1000000
    case '1m-3m':
      return priceValue >= 1000000 && priceValue <= 3000000
    case '20m-100m':
      return priceValue >= 20000000 && priceValue <= 100000000
    case 'over-100m':
      return priceValue > 100000000
    default:
      return true
  }
}

export function buildWhatsAppUrl(phoneDigits, message) {
  const cleanDigits = (phoneDigits || COMPANY.whatsappNumber).replace(/\D/g, '')
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`
}
