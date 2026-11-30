import {
  ArrowRight,
  Bath,
  BedDouble,
  Heart,
  LandPlot,
  MapPin,
  Maximize2,
  MessageCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  UserCheck,
  X,
} from 'lucide-react'
import {
  AGENT_BY_NAME,
  BED_OPTIONS,
  LOCATIONS,
  PRICE_RANGES,
  buildWhatsAppUrl,
} from '../data/properties'

const TYPE_TABS = ['All', 'Rent', 'Sale', 'Shortlet']

export default function ListingsSection({
  properties,
  totalListingsCount,
  filters,
  onFilterChange,
  onResetFilters,
  onSelectProperty,
  savedIds,
  onToggleSave,
}) {
  const hasActiveFilters =
    filters.type !== 'All' ||
    filters.location !== 'All' ||
    filters.priceRange !== 'all' ||
    filters.beds !== 'all' ||
    filters.onlyAvailable ||
    filters.agentName !== 'All' ||
    filters.query.trim() !== ''

  return (
    <section id="listings" className="bg-[#F5F4F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Nexora-exact Asymmetric Featured Properties Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#646B66] uppercase">
              FEATURED PROPERTIES
            </p>
            <div className="mt-2.5 flex items-center gap-4">
              <h2 className="font-serif text-3xl leading-[1.1] font-normal text-[#141917] sm:text-4xl lg:text-[44px]">
                Spaces that inspire
              </h2>
              <button
                type="button"
                onClick={onResetFilters}
                aria-label="Show all featured properties"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#141917]/40 text-[#141917] hover:border-[#13231D] hover:bg-[#13231D] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-w-sm">
            <p className="text-xs leading-relaxed text-[#646B66] sm:text-sm">
              From executive GRA flats to detached duplexes and titled land,
              explore 12 handpicked Port Harcourt properties that match your
              lifestyle.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#141917] hover:text-[#646B66]"
            >
              <span>View All {totalListingsCount} Properties</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Clean Architectural Filter Bar */}
        <div className="mt-9 rounded-2xl border border-[#E5E3DC] bg-white p-4 shadow-[0_6px_24px_-18px_rgba(19,35,29,0.14)]">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {TYPE_TABS.map((tab) => {
                const isActive = filters.type === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onFilterChange({ type: tab })}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-[#13231D] text-white'
                        : 'border border-[#E5E3DC] bg-[#F5F4F0] text-[#4C544F] hover:border-[#13231D] hover:text-[#13231D]'
                    }`}
                  >
                    {tab === 'All'
                      ? `All (${totalListingsCount})`
                      : tab === 'Shortlet'
                        ? 'Shortlet'
                        : `For ${tab}`}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#7B827D]" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => onFilterChange({ query: e.target.value })}
                placeholder="Search GRA, Duplex, Shortlet..."
                className="w-full rounded-full border border-[#E5E3DC] bg-[#F5F4F0]/70 py-2 pr-8 pl-9 text-xs text-[#141917] placeholder:text-[#8A908B] focus:border-[#13231D] focus:bg-white focus:outline-none"
              />
              {filters.query && (
                <button
                  type="button"
                  onClick={() => onFilterChange({ query: '' })}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#7B827D] hover:text-[#141917]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-2.5 border-t border-[#F0EFEA] pt-3.5 sm:grid-cols-2 lg:grid-cols-5">
            <select
              aria-label="Filter by location"
              value={filters.location}
              onChange={(e) => onFilterChange({ location: e.target.value })}
              className="rounded-lg border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2 text-xs font-medium text-[#2A302C] focus:border-[#13231D] focus:bg-white focus:outline-none"
            >
              <option value="All">All Locations</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by price range"
              value={filters.priceRange}
              onChange={(e) => onFilterChange({ priceRange: e.target.value })}
              className="rounded-lg border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2 text-xs font-medium text-[#2A302C] focus:border-[#13231D] focus:bg-white focus:outline-none"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by bedrooms"
              value={filters.beds}
              onChange={(e) => onFilterChange({ beds: e.target.value })}
              className="rounded-lg border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2 text-xs font-medium text-[#2A302C] focus:border-[#13231D] focus:bg-white focus:outline-none"
            >
              {BED_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort properties"
              value={filters.sort}
              onChange={(e) => onFilterChange({ sort: e.target.value })}
              className="rounded-lg border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2 text-xs font-medium text-[#2A302C] focus:border-[#13231D] focus:bg-white focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#2A302C]">
                <input
                  type="checkbox"
                  checked={filters.onlyAvailable}
                  onChange={(e) =>
                    onFilterChange({ onlyAvailable: e.target.checked })
                  }
                  className="h-3.5 w-3.5 rounded accent-[#13231D]"
                />
                Available
              </label>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#13231D] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              ) : (
                <span className="text-[11px] font-medium text-[#646B66]">
                  {properties.length} shown
                </span>
              )}
            </div>
          </div>

          {filters.agentName !== 'All' && (
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#13231D] px-3 py-1 text-[11px] font-semibold text-white">
                <SlidersHorizontal className="h-3 w-3 text-[#C7A977]" />
                Agent: {filters.agentName}
                <button
                  type="button"
                  onClick={() => onFilterChange({ agentName: 'All' })}
                  aria-label="Clear agent filter"
                  className="ml-0.5 hover:text-[#C7A977]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            </div>
          )}
        </div>

        {/* Listings Grid */}
        {properties.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#D6D3CA] bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl font-normal text-[#141917]">
              No properties match your current filter
            </p>
            <p className="mt-2 text-sm text-[#646B66]">
              Try widening your price range, selecting another Port Harcourt
              location, or resetting filters.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#13231D] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Show All {totalListingsCount} Listings
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => {
              const isSaved = savedIds.includes(property.id)
              const agent = AGENT_BY_NAME[property.agentName]
              const isRented = property.status === 'Rented'
              const whatsappUrl = buildWhatsAppUrl(
                agent?.whatsappNumber,
                `Hello ${property.agentName}, I'm interested in "${property.title}" (${property.priceDisplay}) listed on LuxeHaven Homes. Please share inspection details.`,
              )

              return (
                <article
                  key={property.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(19,35,29,0.22)]"
                >
                  {/* Image with Nexora-style bottom-left white status pill */}
                  <div
                    onClick={() => onSelectProperty(property)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectProperty(property)
                      }
                    }}
                    className="relative aspect-[16/10.5] cursor-pointer overflow-hidden bg-[#ECEAE4]"
                  >
                    <img
                      src={property.image}
                      alt={property.title}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isRented ? 'brightness-75 saturate-75' : ''
                      }`}
                    />

                    {/* Top-right Save Heart */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleSave(property)
                      }}
                      aria-label={
                        isSaved ? 'Remove from saved' : 'Save property'
                      }
                      className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#141917] shadow-xs backdrop-blur-xs hover:scale-105"
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          isSaved
                            ? 'fill-[#C7A977] text-[#C7A977]'
                            : 'text-[#4C544F]'
                        }`}
                      />
                    </button>

                    {/* Nexora Bottom-left White Pill Badge */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                      <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-[#141917] shadow-xs">
                        {property.type === 'Shortlet'
                          ? 'Shortlet'
                          : `For ${property.type}`}
                      </span>
                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold shadow-xs ${
                          isRented
                            ? 'bg-[#8E3B2E] text-white'
                            : 'bg-[#13231D]/90 text-white'
                        }`}
                      >
                        {property.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Body matching Nexora typography & hairline layout */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProperty(property)}
                        className="text-left text-[15.5px] font-semibold text-[#141917] hover:text-[#4C544F]"
                      >
                        {property.title}
                      </button>
                      <span className="shrink-0 text-sm font-bold text-[#13231D]">
                        {property.priceDisplay}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#646B66]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8A908B]" />
                      <span>{property.location}, Port Harcourt</span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#646B66]">
                      {property.description}
                    </p>

                    {/* Feature Tags */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {property.features.map((feature) => (
                        <span
                          key={feature}
                          className="rounded bg-[#F5F4F0] px-2 py-0.5 text-[10.5px] font-medium text-[#4C544F]"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Agent & Quick WhatsApp Row */}
                    <div className="mt-3.5 flex items-center justify-between text-[11.5px] text-[#646B66]">
                      <span className="inline-flex items-center gap-1.5">
                        <UserCheck className="h-3.5 w-3.5 text-[#13231D]" />
                        <span>
                          Agent:{' '}
                          <strong className="font-semibold text-[#141917]">
                            {property.agentName}
                          </strong>
                        </span>
                      </span>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#13231D] hover:text-[#C7A977]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>

                    {/* Nexora Bottom Specs Row with subtle hairline */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#ECEAE4] pt-3.5 text-[11.5px] font-medium text-[#545B56]">
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                        {property.isLand ? (
                          <span className="inline-flex items-center gap-1.5">
                            <LandPlot className="h-3.5 w-3.5 text-[#7B827D]" />
                            Land • {property.size}
                          </span>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="h-3.5 w-3.5 text-[#7B827D]" />
                              {property.beds}{' '}
                              {property.beds === 1 ? 'Bed' : 'Beds'}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Bath className="h-3.5 w-3.5 text-[#7B827D]" />
                              {property.baths}{' '}
                              {property.baths === 1 ? 'Bath' : 'Baths'}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Maximize2 className="h-3 w-3 text-[#7B827D]" />
                              {property.size}
                            </span>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProperty(property)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#13231D] hover:underline"
                      >
                        Details
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
