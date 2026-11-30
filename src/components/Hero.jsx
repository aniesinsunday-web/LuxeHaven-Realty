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
    subtitle: '₦0 viewing fee before payment',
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
      {/* Full-bleed Dark Twilight Architectural Hero matching Nexora */}
      <div className="relative overflow-hidden bg-[#0E1A17] pt-24 pb-10 text-white lg:pt-28 lg:pb-12">
        {/* Background Modern Illuminated House */}
        <div className="absolute inset-0">
          <img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={`Modern luxury home in ${currentSlide.caption}`}
            className="h-full w-full object-cover object-center transition-opacity duration-500 animate-fade-in"
          />
          {/* Deep obsidian-pine left-to-right editorial gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, #0D1916 0%, rgba(13,25,22,0.94) 34%, rgba(13,25,22,0.72) 52%, rgba(13,25,22,0.22) 76%, rgba(13,25,22,0.45) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0D1916] via-[#0D1916]/60 to-transparent" />
        </div>

        {/* Handwritten script flourish on right house facade like Nexora "A Brighter You" */}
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

        {/* Main Hero Content Container */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl py-8 lg:py-12 animate-fade-in-up">
            {/* Wide-tracked uppercase eyebrow */}
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#C7A977] uppercase">
              MORE THAN SPACES • {COMPANY.rcNumber}
            </p>

            {/* Tall Refined Editorial Serif Headline */}
            <h1 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Find a Home You Love in Port Harcourt
            </h1>

            {/* Signature curved champagne underline swoop */}
            <svg
              viewBox="0 0 180 14"
              className="mt-2 h-3.5 w-36 text-[#C7A977]"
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

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#C2CBC5]">
              Thoughtfully verified rentals, luxury duplexes, executive
              shortlets, and titled land across Port Harcourt — with zero agent
              wahala.
            </p>

            {/* Nexora-style Circular White Arrow CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onSearchSubmit}
                className="group inline-flex items-center gap-3.5 text-sm font-medium text-white hover:text-[#C7A977]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#13231D] shadow-md transition group-hover:scale-105 group-hover:bg-[#C7A977]">
                  <ArrowRight className="h-4.5 w-4.5" />
                </span>
                <span>Explore Properties</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenInspection(null)}
                className="text-xs font-medium tracking-wider text-[#C6CFC9] underline decoration-[#C7A977]/60 underline-offset-4 hover:text-white"
              >
                Book Free Inspection
              </button>
            </div>

            {/* Overlapping Client Avatars + Trusted By Counter */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3.5">
                <div className="flex -space-x-2.5">
                  {TRUST_AVATARS.map((person) => (
                    <img
                      key={person.name}
                      src={person.photo}
                      alt={person.name}
                      className="h-9 w-9 rounded-full border-2 border-[#0E1A17] object-cover object-top"
                    />
                  ))}
                </div>
                <div className="text-xs leading-snug">
                  <span className="block text-[#9AA69F]">Trusted by</span>
                  <span className="font-semibold text-white">
                    500+ Port Harcourt Families
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Integrated Glass Search Bar + Interactive Slide Counter */}
          <div className="mt-4 flex flex-col gap-5 border-t border-white/12 pt-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Compact Translucent Architectural Search Bar (Location, Type, Price, Beds) */}
            <form
              onSubmit={handleSubmit}
              className="flex-1 rounded-2xl border border-white/15 bg-[#0E1A17]/75 p-2.5 backdrop-blur-md lg:max-w-4xl lg:rounded-full lg:px-3 lg:py-2"
            >
              <div className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.95fr_1.1fr_0.85fr_auto] lg:gap-0">
                <label className="flex items-center gap-2.5 px-3 py-1 lg:border-r lg:border-white/12">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium tracking-wider text-[#9AA69F] uppercase">
                      Location
                    </span>
                    <select
                      aria-label="Location"
                      value={filters.location}
                      onChange={(e) =>
                        onFilterChange({ location: e.target.value })
                      }
                      className="w-full cursor-pointer bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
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

                <label className="flex items-center gap-2.5 px-3 py-1 lg:border-r lg:border-white/12">
                  <Home className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium tracking-wider text-[#9AA69F] uppercase">
                      Type
                    </span>
                    <select
                      aria-label="Property Type"
                      value={filters.type}
                      onChange={(e) => onFilterChange({ type: e.target.value })}
                      className="w-full cursor-pointer bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      <option value="All">Any type</option>
                      <option value="Rent">Rent</option>
                      <option value="Sale">Sale</option>
                      <option value="Shortlet">Shortlet</option>
                    </select>
                  </div>
                </label>

                <label className="flex items-center gap-2.5 px-3 py-1 lg:border-r lg:border-white/12">
                  <Tag className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium tracking-wider text-[#9AA69F] uppercase">
                      Price
                    </span>
                    <select
                      aria-label="Price Range"
                      value={filters.priceRange}
                      onChange={(e) =>
                        onFilterChange({ priceRange: e.target.value })
                      }
                      className="w-full cursor-pointer bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      {PRICE_RANGES.map((range) => (
                        <option key={range.value} value={range.value}>
                          {range.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <label className="flex items-center gap-2.5 px-3 py-1">
                  <BedDouble className="h-4 w-4 shrink-0 text-[#C7A977]" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium tracking-wider text-[#9AA69F] uppercase">
                      Beds
                    </span>
                    <select
                      aria-label="Beds"
                      value={filters.beds}
                      onChange={(e) => onFilterChange({ beds: e.target.value })}
                      className="w-full cursor-pointer bg-transparent text-xs font-medium text-white focus:outline-none [&>option]:bg-[#13231D] [&>option]:text-white"
                    >
                      {BED_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                <div className="sm:col-span-2 lg:col-span-1 lg:pl-2">
                  <button
                    type="submit"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#13231D] hover:bg-[#C7A977]"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Search ({totalCount})</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Nexora Slide Pager 01 02 03 ——— ← → */}
            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <div className="flex items-center gap-3 text-xs font-medium">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={
                      idx === slideIndex
                        ? 'font-bold text-white'
                        : 'text-white/40 hover:text-white/75'
                    }
                  >
                    {slide.id}
                  </button>
                ))}
                <span className="hidden h-[1px] w-16 bg-white/30 sm:block" />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous showcase slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 hover:border-white hover:bg-white/10 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next showcase slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 hover:border-white hover:bg-white/10 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column White Horizontal Value Strip (Why Choose Us) directly matching Nexora */}
      <div id="why-us" className="border-b border-[#E5E3DC] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#ECEAE4] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {VALUE_PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 py-6 sm:px-5 lg:first:pl-0 lg:last:pr-0"
              >
                <Icon className="h-6 w-6 shrink-0 stroke-[1.5] text-[#13231D]" />
                <div>
                  <h2 className="text-xs font-bold text-[#141917]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#646B66]">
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
