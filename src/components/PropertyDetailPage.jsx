import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  LandPlot,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react'
import {
  AGENT_BY_NAME,
  COMPANY,
  PROPERTIES,
  buildWhatsAppUrl,
} from '../data/properties'

export default function PropertyDetailPage({
  property,
  onBack,
  onSelectProperty,
  isSaved,
  onToggleSave,
  onNotify,
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [booking, setBooking] = useState({
    name: '',
    phone: '',
    date: '',
    time: '10:00 AM',
  })
  const [bookingSubmitted, setBookingSubmitted] = useState(false)

  const gallery =
    property.gallery && property.gallery.length > 0
      ? property.gallery
      : [property.image]
  const safeIndex = activeIndex < gallery.length ? activeIndex : 0
  const agent = AGENT_BY_NAME[property.agentName]
  const isRented = property.status === 'Rented'

  const whatsappUrl = buildWhatsAppUrl(
    agent?.whatsappNumber,
    `Hello ${property.agentName}, I'm viewing "${property.title}" (${property.priceDisplay}, Ref: LH-${String(property.id).padStart(3, '0')}) on LuxeHaven Homes. I'd like to schedule a free inspection.`,
  )

  const similarProperties = PROPERTIES.filter(
    (item) => item.id !== property.id && item.type === property.type,
  ).slice(0, 3)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#property/${property.id}`
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
      }
      onNotify(`Link copied for "${property.title}"`)
    } catch {
      onNotify(`Share this listing: ${property.title} (${property.priceDisplay})`)
    }
  }

  const handleBookingSubmit = (event) => {
    event.preventDefault()
    if (!booking.name.trim() || !booking.phone.trim() || !booking.date) {
      onNotify('Please fill in your name, phone number, and preferred date.')
      return
    }
    setBookingSubmitted(true)
    onNotify(`Free inspection booked with ${property.agentName}!`)
  }

  const bookingWhatsappUrl = buildWhatsAppUrl(
    agent?.whatsappNumber,
    `Hello ${property.agentName}, my name is ${booking.name} (${booking.phone}). I just booked a free inspection for "${property.title}" on ${booking.date} at ${booking.time}.`,
  )

  return (
    <div className="min-h-screen bg-[#F5F4F0] pt-[64px] pb-24 sm:pt-[72px] lg:pb-20 animate-fade-in">
      {/* Top Action Strip */}
      <div className="border-b border-[#E5E3DC] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#DCDAD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#141917] hover:border-[#13231D] sm:px-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
            <span className="hidden sm:inline">to All Listings</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCDAD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#141917] hover:border-[#13231D] sm:px-4"
            >
              <Share2 className="h-3.5 w-3.5" />
              Share
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(property)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold sm:px-4 ${
                isSaved
                  ? 'border-[#13231D] bg-[#13231D] text-white'
                  : 'border-[#DCDAD2] bg-white text-[#141917] hover:border-[#13231D]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  isSaved ? 'fill-[#C7A977] text-[#C7A977]' : ''
                }`}
              />
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column: Gallery + Details */}
          <div className="space-y-6 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white">
              <div className="relative aspect-[16/10] bg-[#0E1A17]">
                <img
                  src={gallery[safeIndex]}
                  alt={`${property.title} — photo ${safeIndex + 1}`}
                  className="h-full w-full object-cover"
                />

                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#141917] shadow-xs">
                    {property.type === 'Shortlet'
                      ? 'Shortlet'
                      : `For ${property.type}`}
                  </span>
                  <span
                    className={`rounded-md px-3 py-1 text-xs font-semibold shadow-xs ${
                      isRented
                        ? 'bg-[#8E3B2E] text-white'
                        : 'bg-[#13231D] text-white'
                    }`}
                  >
                    {property.status}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="View full screen photo"
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#0E1A17]/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs hover:bg-[#0E1A17]"
                >
                  <Expand className="h-3.5 w-3.5" />
                  Expand ({safeIndex + 1}/{gallery.length})
                </button>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-[#141917] shadow-md hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-[#141917] shadow-md hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-3 sm:gap-3 sm:p-4">
                  {gallery.map((photo, idx) => (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative aspect-[16/10] overflow-hidden rounded-lg border-2 sm:rounded-xl ${
                        idx === safeIndex
                          ? 'border-[#13231D]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo}
                        alt={`${property.title} thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#E5E3DC] bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#ECEAE4] pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#646B66]">
                    <MapPin className="h-3.5 w-3.5 text-[#C7A977]" />
                    <span>{property.location}, Port Harcourt, Rivers State</span>
                  </div>
                  <h1 className="mt-2 font-serif text-2xl font-normal text-[#141917] sm:text-3xl">
                    {property.title}
                  </h1>
                  <p className="mt-1 text-xs text-[#7B827D]">
                    Ref: LH-{String(property.id).padStart(3, '0')} • Verified by{' '}
                    {COMPANY.name} ({COMPANY.rcNumber})
                  </p>
                </div>

                <div className="sm:text-right">
                  <span className="text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                    Asking Price
                  </span>
                  <div className="mt-1 font-serif text-2xl font-semibold text-[#13231D] sm:text-3xl">
                    {property.priceDisplay}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {property.isLand ? (
                  <div className="rounded-xl bg-[#F5F4F0] p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#646B66]">
                      <LandPlot className="h-3.5 w-3.5 text-[#13231D]" />
                      Category
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#141917]">
                      Land Plot
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="rounded-xl bg-[#F5F4F0] p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#646B66]">
                        <BedDouble className="h-3.5 w-3.5 text-[#13231D]" />
                        Bedrooms
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#141917]">
                        {property.beds}{' '}
                        {property.beds === 1 ? 'Bedroom' : 'Bedrooms'}
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#F5F4F0] p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#646B66]">
                        <Bath className="h-3.5 w-3.5 text-[#13231D]" />
                        Bathrooms
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#141917]">
                        {property.baths}{' '}
                        {property.baths === 1 ? 'Bathroom' : 'Bathrooms'}
                      </div>
                    </div>
                  </>
                )}

                <div className="rounded-xl bg-[#F5F4F0] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#646B66]">
                    <Maximize2 className="h-3.5 w-3.5 text-[#13231D]" />
                    Size
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#141917]">
                    {property.size}
                  </div>
                </div>

                <div className="rounded-xl bg-[#F5F4F0] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#646B66]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#13231D]" />
                    Status
                  </div>
                  <div
                    className={`mt-1 text-sm font-semibold ${
                      isRented ? 'text-[#8E3B2E]' : 'text-[#13231D]'
                    }`}
                  >
                    {property.status}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="font-serif text-xl font-normal text-[#141917]">
                  Property Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#545B56]">
                  {property.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#ECEAE4] pt-6">
                <h2 className="font-serif text-xl font-normal text-[#141917]">
                  Key Features &amp; Amenities
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {property.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/70 px-3.5 py-2.5 text-xs font-semibold text-[#141917]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#13231D]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-[#E5E3DC] bg-white p-5 sm:p-6">
              <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#646B66] uppercase">
                Listing Advisor
              </p>

              {agent && (
                <div className="mt-4 flex items-center gap-4">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="h-16 w-16 rounded-full border border-[#DCDAD2] object-cover object-top"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-normal text-[#141917]">
                      {agent.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#646B66]">
                      {agent.role}
                    </p>
                    <p className="mt-0.5 text-xs text-[#7B827D]">
                      {agent.phone}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-5 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#13231D] px-4 py-3 text-xs font-semibold text-white hover:bg-[#0E1A17]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C7A977]" />
                  Chat Agent on WhatsApp
                </a>

                <a
                  href={`tel:${(agent?.phone || COMPANY.phone).replace(/\s+/g, '')}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DCDAD2] bg-[#F5F4F0]/60 px-4 py-2.5 text-xs font-semibold text-[#141917] hover:border-[#13231D] hover:bg-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {agent?.phone || COMPANY.phone}
                </a>

                <a
                  href={`mailto:${agent?.email || COMPANY.email}?subject=${encodeURIComponent(`Enquiry: ${property.title}`)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5E3DC] px-4 py-2.5 text-xs font-medium text-[#545B56] hover:bg-[#F5F4F0]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email {agent?.email || COMPANY.email}
                </a>
              </div>
            </div>

            <div
              id="detail-booking"
              className="scroll-mt-24 rounded-2xl border border-[#E5E3DC] bg-white p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-[#13231D]" />
                <h3 className="font-serif text-lg font-normal text-[#141917]">
                  {isRented ? 'Request Similar Unit' : 'Book Free Inspection'}
                </h3>
              </div>
              <p className="mt-1 text-xs text-[#646B66]">
                {isRented
                  ? 'This flat is currently rented. Leave your details to inspect similar available flats in Port Harcourt.'
                  : '₦0 inspection fee. Pick a convenient date and our advisor will meet you on-site.'}
              </p>

              {bookingSubmitted ? (
                <div className="mt-4 rounded-xl border border-[#E5E3DC] bg-[#F5F4F0] p-4 text-center">
                  <CheckCircle2 className="mx-auto h-7 w-7 text-[#13231D]" />
                  <h4 className="mt-2 text-sm font-bold text-[#141917]">
                    Inspection Confirmed!
                  </h4>
                  <p className="mt-1 text-xs text-[#646B66]">
                    {property.agentName} will contact{' '}
                    <strong>{booking.phone}</strong> ahead of{' '}
                    <strong>{booking.date}</strong> ({booking.time}).
                  </p>
                  <a
                    href={bookingWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#13231D] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C7A977]" />
                    Send Confirmation on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setBookingSubmitted(false)}
                    className="mt-2 text-xs font-medium text-[#646B66] hover:text-[#141917]"
                  >
                    Book another time
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="mt-4 space-y-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#646B66]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={booking.name}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="e.g. Chinedu Okafor"
                      className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:min-h-0 sm:text-xs"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#646B66]">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={booking.phone}
                      onChange={(e) =>
                        setBooking((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="e.g. 0803 123 4567"
                      className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:min-h-0 sm:text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-2.5">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#646B66]">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={booking.date}
                        onChange={(e) =>
                          setBooking((prev) => ({
                            ...prev,
                            date: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2.5 text-xs focus:border-[#13231D] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#646B66]">
                        Time Slot
                      </label>
                      <select
                        value={booking.time}
                        onChange={(e) =>
                          setBooking((prev) => ({
                            ...prev,
                            time: e.target.value,
                          }))
                        }
                        className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:min-h-0 sm:px-2.5 sm:text-xs"
                      >
                        <option>10:00 AM</option>
                        <option>12:00 PM</option>
                        <option>2:30 PM</option>
                        <option>4:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] w-full rounded-full bg-[#13231D] px-4 py-3 text-xs font-semibold text-white hover:bg-[#0E1A17]"
                  >
                    {isRented
                      ? 'Notify Me of Similar Flats'
                      : 'Confirm Free Inspection'}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>

        {similarProperties.length > 0 && (
          <div className="mt-14">
            <h2 className="font-serif text-2xl font-normal text-[#141917]">
              Similar Properties in Port Harcourt
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {similarProperties.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(0)
                    setBookingSubmitted(false)
                    onSelectProperty(item)
                  }}
                  className="group overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white text-left transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#ECEAE4]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-[#141917]">
                      {item.priceDisplay}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <div>
                      <span className="text-[11px] text-[#646B66]">
                        {item.location}
                      </span>
                      <h3 className="mt-0.5 text-sm font-semibold text-[#141917]">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#13231D]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E3DC] bg-white/95 px-4 py-3 shadow-[0_-10px_28px_-14px_rgba(14,26,23,0.22)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[10px] font-semibold tracking-wider text-[#646B66] uppercase">
              {property.type === 'Shortlet' ? 'Shortlet' : `For ${property.type}`}
            </span>
            <span className="block truncate text-sm font-bold text-[#13231D]">
              {property.priceDisplay}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#DCDAD2] bg-[#F5F4F0] px-4 text-xs font-semibold text-[#13231D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#detail-booking"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#13231D] px-4 text-xs font-semibold text-white"
            >
              <Calendar className="h-3.5 w-3.5 text-[#C7A977]" />
              <span>Inspect</span>
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1310]/94 p-4 animate-fade-in"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen gallery"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[85vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={gallery[safeIndex]}
              alt={`${property.title} full view`}
              className="max-h-[85vh] w-auto rounded-xl object-contain"
            />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous fullscreen image"
                  className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-[#141917] hover:bg-white"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next fullscreen image"
                  className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-[#141917] hover:bg-white"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
