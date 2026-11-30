import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BedDouble,
  CalendarHeart,
  Handshake,
  Home,
  MapPin,
  Search,
  Tag,
  WalletCards,
} from 'lucide-react'
import {
  AGENTS,
  BED_OPTIONS,
  COMPANY,
  LOCATIONS,
  PRICE_RANGES,
  TESTIMONIALS,
} from '../data/properties'

const HERO_SLIDES = [
  {
    id: '01',
    image:
      'https://images.unsplash.com/photo-1762811054947-605b20298615?auto=format&fit=crop&w=1920&q=85',
    caption: 'Peter Odili Road, PH',
    scriptTop: 'A Better',
    scriptBottom: 'Home',
  },
  {
    id: '02',
    image:
      'https://images.unsplash.com/photo-1745761320791-5ae142edee8c?auto=format&fit=crop&w=1920&q=85',
    caption: 'GRA Phase 2, PH',
    scriptTop: 'Modern',
    scriptBottom: 'Living',
  },
  {
    id: '03',
    image:
      'https://images.unsplash.com/photo-1757361652977-218a1173e8d6?auto=format&fit=crop&w=1920&q=85',
    caption: 'Eliozu Estates, PH',
    scriptTop: 'Verified',
    scriptBottom: 'Luxury',
  },
]

const VALUE_PILLARS = [
  {
    title: 'Verified Listings',
    subtitle: 'Physically inspected PH homes',
    icon: BadgeCheck,
  },
  {
    title: 'No Agent Wahala',
    subtitle: 'Direct registered advisors',
    icon: Handshake,
  },
  {
    title: 'Free Inspection',
    subtitle: '₦0 viewing fee always',
    icon: CalendarHeart,
  },
  {
    title: 'Flexible Payment',
    subtitle: 'Rentals, sales & shortlets',
    icon: WalletCards,
  },
]

const TRUST_AVATARS = [
  ...TESTIMONIALS.map((t) => ({ name: t.author, photo: t.photo })),
  { name: AGENTS[0].name, photo: AGENTS[0].photo },
]

export default function Hero({
  filters,
  onFilterChange,
  onSearchSubmit,
  onOpenInspection,
  totalCount,
}) {
  const [slideIndex, setSlideIndex] = useState(0)
  const currentSlide = HERO_SLIDES[slideIndex]

  const handleSubmit = (event) => {
    event.preventDefault()
    onSearchSubmit()
  }

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="top" className="relative">
      {/* Full-bleed Dark Twilight Architectural Hero */}
      <div className="relative overflow-hidden bg-[#0E1A17] pt-20 pb-8 text-white sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12">
        {/* Background Modern Illuminated House */}
        <div className="absolute inset-0">
          <img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={`Modern luxury home in ${currentSlide.caption}`}
            className="h-full w-full object-cover object-center transition-opacity duration-500 animate-fade-in"
          />
          {/* Mobile scrim for crisp legibility on small screens */}
          <div className="absolute inset-0 bg-[#0D1916]/65 lg:hidden" />
          {/* Desktop obsidian-pine left-to-right editorial gradient */}
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(95deg, #0D1916 0%, rgba(13,25,22,0.94) 34%, rgba(13,25,22,0.72) 52%, rgba(13,25,22,0.22) 76%, rgba(13,25,22,0.45) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D1916] via-[#0D1916]/70 to-transparent" />
        </div>

        {/* Handwritten script flourish on right house facade (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[34%] right-[7%] hidden -rotate-6 text-center select-none lg:block"
        >
          <span className="font-script block text-3xl leading-none text-white/90 drop-shadow-md">
            {currentSlide.scriptTop}
          </span>
          <span className="font-script block text-4xl leading-tight text-white drop-shadow-md">
            {currentSlide.scriptBottom}
          </span>
          <svg
            viewBox="0 0 120 14"
            className="mx-auto mt-0.5 w-24 text-white/90"
            fill="none"
          >
            <path
              d="M4 10C38 4 84 2 116 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Main Hero Content */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl py-5 sm:py-8 lg:py-12 animate-fade-in-up">
            <p className="text-[10px] font-medium tracking-[0.22em] text-[#C7A977] uppercase sm:text-[11px] sm:tracking-[0.26em]">
              MORE THAN SPACES • {COMPANY.rcNumber}
            </p>

            <h1 className="mt-3.5 font-serif text-[34px] leading-[1.08] font-normal tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-[62px]">
              Find a Home You Love in Port Harcourt
            </h1>

            <svg
              viewBox="0 0 180 14"
              className="mt-2 h-3 w-32 text-[#C7A977] sm:h-3.5 sm:w-36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 10C54 2 116 2 178 9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-[#D0D8D3] sm:mt-5 sm:text-sm">
              Thoughtfully verified rentals, luxury duplexes, executive
              shortlets, and titled land across Port Harcourt — with zero agent
              wahala.
            </p>

            {/* Primary CTA Row */}
            <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
              <button
                type="button"
                onClick={onSearchSubmit}
                className="group inline-flex items-center gap-3 text-sm font-medium text-white hover:text-[#C7A977]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#13231D] shadow-md transition group-hover:scale-105 group-hover:bg-[#C7A977]">
                  <ArrowRight className="h-4.5 w-4.5" />
                </span>
                <span>Explore Properties</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenInspection(null)}
                className="py-2 text-xs font-medium tracking-wider text-[#D0D8D3] underline decoration-[#C7A977]/70 underline-offset-4 hover:text-white"
              >
                Book Free Inspection
              </button>
            </div>

            {/* Overlapping Client Avatars + Trusted By */}
            <div className="mt-7 flex items-center gap-3.5 sm:mt-10">
              <div className="flex -space-x-2.5">
                {TRUST_AVATARS.map((person) => (
                  <img
                    key={person.name}
                    src={person.photo}
                    alt={person.name}
                    className="h-8 w-8 rounded-full border-2 border-[#0E1A17] object-cover object-top sm:h-9 sm:w-9"
                  />
                ))}
              </div>
              <div className="text-xs leading-snug">
                <span className="block text-[#A9B5AE]">Trusted by</span>
                <span className="font-semibold text-white">
                  500+ Port Harcourt Families
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Row: Mobile-Friendly 2x2 Glass Search Bar + Interactive Slide Counter */}
          <div className="mt-2 flex flex-col gap-4 border-t border-white/12 pt-5 sm:mt-4 sm:gap-5 sm:pt-6 lg:flex-row lg:items-center lg:justify-between">
            <form
              onSubmit={handleSubmit}
              className="w-full flex-1 rounded-2xl border border-white/15 bg-[#0E1A17]/82 p-3 backdrop-blur-md lg:max-w-4xl lg:rounded-full lg:px-3 lg:py-2"
            >
              <div className="grid grid-cols-2 items-center gap-2 lg:grid-cols-[1.15fr_0.95fr_1.1fr_0.85fr_auto] lg:gap-0">
                <label className="flex min-h-[48px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 lg:min-h-0 lg:rounded-none lg:border-0 lg:border-r lg:border-white/12 lg:bg-transparent lg:py-1">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[9.5px] font-medium tracking-wider text-[#A9B5AE] uppercase sm:text-[10px]">
                      Location
                    </span>
                    <select
                      aria-label="Location"
                      value={filters.location}
                      onChange={(e) =>
                        onFilterChange({ location: e.target.value })
                      }
                      className="w-full cursor-pointer truncate bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      <option value="All">All Port Harcourt</option>
                      {LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <label className="flex min-h-[48px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 lg:min-h-0 lg:rounded-none lg:border-0 lg:border-r lg:border-white/12 lg:bg-transparent lg:py-1">
                  <Home className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[9.5px] font-medium tracking-wider text-[#A9B5AE] uppercase sm:text-[10px]">
                      Type
                    </span>
                    <select
                      aria-label="Property Type"
                      value={filters.type}
                      onChange={(e) => onFilterChange({ type: e.target.value })}
                      className="w-full cursor-pointer truncate bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      <option value="All">Any type</option>
                      <option value="Rent">Rent</option>
                      <option value="Sale">Sale</option>
                      <option value="Shortlet">Shortlet</option>
                    </select>
                  </div>
                </label>

                <label className="flex min-h-[48px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 lg:min-h-0 lg:rounded-none lg:border-0 lg:border-r lg:border-white/12 lg:bg-transparent lg:py-1">
                  <Tag className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[9.5px] font-medium tracking-wider text-[#A9B5AE] uppercase sm:text-[10px]">
                      Price
                    </span>
                    <select
                      aria-label="Price Range"
                      value={filters.priceRange}
                      onChange={(e) =>
                        onFilterChange({ priceRange: e.target.value })
                      }
                      className="w-full cursor-pointer truncate bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      {PRICE_RANGES.map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <label className="flex min-h-[48px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 lg:min-h-0 lg:rounded-none lg:border-0 lg:bg-transparent lg:py-1">
                  <BedDouble className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[9.5px] font-medium tracking-wider text-[#A9B5AE] uppercase sm:text-[10px]">
                      Beds
                    </span>
                    <select
                      aria-label="Beds"
                      value={filters.beds}
                      onChange={(e) => onFilterChange({ beds: e.target.value })}
                      className="w-full cursor-pointer truncate bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      {BED_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <div className="col-span-2 pt-0.5 lg:col-span-1 lg:pt-0 lg:pl-2">
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#13231D] hover:bg-[#C7A977] lg:h-10"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Search ({totalCount})</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Slide Pager */}
            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <div className="flex items-center gap-3 text-xs font-medium">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`px-1 py-1 ${
                      idx === slideIndex
                        ? 'font-bold text-white'
                        : 'text-white/45 hover:text-white/80'
                    }`}
                  >
                    {slide.id}
                  </button>
                ))}
                <span className="hidden h-[1px] w-14 bg-white/30 sm:block" />
                <span className="text-[11px] text-[#A9B5AE] lg:hidden">
                  {currentSlide.caption}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous showcase slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 hover:border-white hover:bg-white/10 hover:text-white lg:h-9 lg:w-9"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next showcase slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 hover:border-white hover:bg-white/10 hover:text-white lg:h-9 lg:w-9"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive 2x2 -> 4-Column White Horizontal Value Strip (Why Choose Us) */}
      <div id="why-us" className="border-b border-[#E5E3DC] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-5 sm:px-6 sm:py-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#ECEAE4] lg:px-8 lg:py-0">
          {VALUE_PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-start gap-2.5 sm:items-center sm:gap-3.5 lg:px-5 lg:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.5] text-[#13231D] sm:mt-0 sm:h-6 sm:w-6" />
                <div className="min-w-0">
                  <h2 className="text-[12px] leading-snug font-bold text-[#141917] sm:text-xs">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-[#646B66] sm:text-[11px]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
