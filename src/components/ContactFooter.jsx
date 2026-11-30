import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { COMPANY, buildWhatsAppUrl } from '../data/properties'

const CURRENT_YEAR = new Date().getFullYear()

export default function ContactFooter({
  selectedService,
  onSelectedServiceChange,
  onNavigateSection,
  onOpenInspection,
  onNotify,
  isDetailView,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const serviceValue = selectedService || 'Rentals'

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      onNotify('Please enter your name, phone number, and enquiry message.')
      return
    }
    setSubmitted(true)
    onNotify('Enquiry received! Our Port Harcourt team will contact you shortly.')
  }

  const directWhatsappUrl = buildWhatsAppUrl(
    COMPANY.whatsappNumber,
    'Hello LuxeHaven Homes, I would like to speak with an agent about properties in Port Harcourt.',
  )

  const enquiryWhatsappUrl = buildWhatsAppUrl(
    COMPANY.whatsappNumber,
    `Hello LuxeHaven Homes, my name is ${form.name} (${form.phone}). Service: ${serviceValue}. Enquiry: ${form.message}`,
  )

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-[#E5E3DC] bg-[#F5F4F0] py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Office Details */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.24em] text-[#646B66] uppercase">
                  GET IN TOUCH
                </p>
                <h2 className="mt-2.5 font-serif text-3xl font-normal text-[#141917] sm:text-4xl">
                  Ready to inspect your next home?
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-[#646B66] sm:text-sm">
                  Visit our Trans Amadi office, call our hotline, or chat
                  directly on WhatsApp for quick, transparent guidance.
                </p>

                <div className="mt-7 divide-y divide-[#E5E3DC] border-y border-[#E5E3DC]">
                  <div className="flex items-start gap-3.5 py-4">
                    <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#13231D]" />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Office Address
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#141917]">
                        {COMPANY.office}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#13231D]" />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                        className="mt-0.5 block text-sm font-medium text-[#141917] hover:underline"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#13231D]" />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-0.5 block text-sm font-medium text-[#141917] hover:underline"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#13231D]" />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Hours &amp; Registration
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#141917]">
                        Mon – Sat: 8:30 AM – 6:00 PM • {COMPANY.rcNumber}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#13231D] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
              >
                <MessageCircle className="h-4 w-4 text-[#C7A977]" />
                Chat Directly on WhatsApp ({COMPANY.phone})
              </a>
            </div>

            {/* Right Enquiry Form */}
            <div className="rounded-2xl border border-[#E5E3DC] bg-white p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-serif text-2xl font-normal text-[#141917]">
                Send a property enquiry
              </h3>
              <p className="mt-1.5 text-xs text-[#646B66] sm:text-sm">
                Tell us what you need — flat, duplex, shortlet, land, or
                property management — and our team will respond promptly.
              </p>

              {submitted ? (
                <div className="mt-7 rounded-2xl border border-[#E5E3DC] bg-[#F5F4F0] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#13231D]" />
                  <h4 className="mt-3 font-serif text-2xl font-normal text-[#141917]">
                    Thank you, {form.name}
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#646B66] sm:text-sm">
                    Your <strong>{serviceValue}</strong> enquiry has been logged
                    with our Port Harcourt desk. An advisor will contact{' '}
                    <strong>{form.phone}</strong> shortly.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={enquiryWhatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#13231D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#C7A977]" />
                      Also Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          message: '',
                        })
                        onSelectedServiceChange('Rentals')
                      }}
                      className="rounded-full border border-[#DCDAD2] bg-white px-5 py-2.5 text-xs font-semibold text-[#141917] hover:bg-[#F5F4F0]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="e.g. Emeka Obi"
                        className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base text-[#141917] placeholder:text-[#8E948F] focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="e.g. +234 803 555 0199"
                        className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base text-[#141917] placeholder:text-[#8E948F] focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="you@example.com"
                        className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base text-[#141917] placeholder:text-[#8E948F] focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                        Service Needed
                      </label>
                      <select
                        value={serviceValue}
                        onChange={(e) => onSelectedServiceChange(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base font-medium text-[#141917] focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                      >
                        <option value="Rentals">Rentals</option>
                        <option value="Sales">Property Sales</option>
                        <option value="Shortlets">Shortlets</option>
                        <option value="Property Management">
                          Property Management
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                      Message / Preferred Location &amp; Budget *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell us the location (e.g. GRA Phase 2, Peter Odili Road, Eliozu), budget, and preferred inspection date..."
                      className="w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base text-[#141917] placeholder:text-[#8E948F] focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#13231D] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Nexora Signature Atmospheric Pre-Footer CTA Banner ("It's a brighter you") */}
      <section className="relative overflow-hidden bg-[#13231D]">
        <img
          src="https://images.unsplash.com/photo-1757361652977-218a1173e8d6?auto=format&fit=crop&w=1920&q=85"
          alt="Luxury tropical Port Harcourt residence at golden hour"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(14,26,23,0.92) 0%, rgba(14,26,23,0.65) 48%, rgba(14,26,23,0.28) 100%)',
          }}
        />

        <div className="relative mx-auto flex min-h-[290px] max-w-7xl flex-col justify-between lg:flex-row lg:items-stretch">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:max-w-xl lg:px-8">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#C7A977] uppercase">
              IT’S MORE THAN A HOME
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] font-normal text-white sm:text-4xl lg:text-[46px]">
              Find your brighter Port Harcourt home
            </h2>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#D2DBD6] sm:text-sm">
              Experience verified living spaces designed for the moments that
              matter — zero agent wahala, ₦0 inspection fee.
            </p>
          </div>

          {/* Right Frosted Vertical Action Panel matching Nexora */}
          <button
            type="button"
            onClick={() => onOpenInspection(null)}
            className="group flex flex-row items-center justify-center gap-3 border-t border-white/15 bg-white/15 px-8 py-6 text-white backdrop-blur-md hover:bg-white/22 lg:w-56 lg:flex-col lg:border-t-0 lg:border-l"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#13231D] shadow-lg transition group-hover:scale-105 group-hover:bg-[#C7A977]">
              <ArrowRight className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold tracking-wider text-white">
              Find Your Home
            </span>
          </button>
        </div>
      </section>

      {/* Minimalist Dark Pine Footer matching Nexora */}
      <footer
        className={`bg-[#111D18] text-[#B4BEB8] ${
          isDetailView ? 'pb-20 lg:pb-0' : 'pb-16 sm:pb-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
            {/* Left Brand Lockup */}
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 36 36"
                className="h-8 w-8 shrink-0 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 16.5L18 5.5L31 16.5V30.5H5V16.5Z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 30.5V21H22V30.5"
                  stroke="#C7A977"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <span className="block text-sm font-bold tracking-[0.22em] text-white uppercase">
                  LUXEHAVEN
                </span>
                <span className="block text-[8.5px] font-medium tracking-[0.22em] text-[#9AA69F] uppercase">
                  HOMES • {COMPANY.rcNumber}
                </span>
              </div>
            </div>

            {/* Center Horizontal Nav Links */}
            <nav className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-[#C6CFC9]">
              {[
                { label: 'Home', href: '#top' },
                { label: 'Properties', href: '#listings' },
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Agents', href: '#agents' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => onNavigateSection(link.href)}
                  className="hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Circular Contact Icon Buttons */}
            <div className="flex items-center gap-2.5">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp LuxeHaven Homes"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#C7A977] hover:text-[#C7A977]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                aria-label="Call LuxeHaven Homes"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#C7A977] hover:text-[#C7A977]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label="Email LuxeHaven Homes"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#C7A977] hover:text-[#C7A977]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Bottom Legal / Address Row */}
          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[11px] text-[#8E9B94] sm:flex-row sm:items-center">
            <p>
              © {CURRENT_YEAR} {COMPANY.name}. All rights reserved. (
              {COMPANY.rcNumber})
            </p>
            <p>
              {COMPANY.office} • {COMPANY.email}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action (hidden on mobile detail view where sticky action bar lives) */}
      <a
        href={directWhatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with LuxeHaven Homes on WhatsApp"
        className={`fixed right-4 bottom-4 z-40 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#13231D] p-3.5 text-xs font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-[#0E1A17] sm:right-5 sm:bottom-5 sm:px-4 sm:py-3 ${
          isDetailView ? 'hidden lg:inline-flex' : 'inline-flex'
        }`}
      >
        <MessageCircle className="h-5 w-5 text-[#C7A977] sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  )
}
