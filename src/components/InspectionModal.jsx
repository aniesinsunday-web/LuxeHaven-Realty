import { useState } from 'react'
import { CalendarCheck, CheckCircle2, MessageCircle, X } from 'lucide-react'
import { COMPANY, PROPERTIES, buildWhatsAppUrl } from '../data/properties'

export default function InspectionModal({
  isOpen,
  initialProperty,
  onClose,
  onNotify,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    propertyTitle: initialProperty?.title || PROPERTIES[0].title,
    date: '',
    time: '10:00 AM',
  })
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.date) {
      onNotify('Please complete all required fields to book your free inspection.')
      return
    }
    setSubmitted(true)
    onNotify('Your free Port Harcourt property inspection is booked!')
  }

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  const whatsappUrl = buildWhatsAppUrl(
    COMPANY.whatsappNumber,
    `Hello LuxeHaven Homes, my name is ${form.name} (${form.phone}). I booked a FREE inspection for "${form.propertyTitle}" on ${form.date} at ${form.time}.`,
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1310]/75 p-3 backdrop-blur-sm animate-fade-in sm:p-4"
      onClick={handleClose}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E5E3DC] bg-white p-5 shadow-2xl sm:p-7 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close inspection modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0] text-[#646B66] hover:text-[#141917]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F4F0] text-[#13231D]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-normal text-[#141917]">
              Free Inspection Scheduled
            </h3>
            <p className="mt-2 text-sm text-[#646B66]">
              Thank you, <strong>{form.name}</strong>. Our advisor will contact{' '}
              <strong>{form.phone}</strong> to confirm your viewing of{' '}
              <strong>{form.propertyTitle}</strong> on{' '}
              <strong>{form.date}</strong> ({form.time}).
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#13231D] px-4 py-3 text-xs font-semibold text-white hover:bg-[#0E1A17]"
              >
                <MessageCircle className="h-4 w-4 text-[#C7A977]" />
                Confirm on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full border border-[#DCDAD2] bg-white px-6 py-3 text-xs font-semibold text-[#141917] hover:bg-[#F5F4F0]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#13231D] text-[#C7A977]">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-normal text-[#141917]">
                  Book a Free Inspection
                </h3>
                <p className="text-xs text-[#646B66]">
                  ₦0 inspection fee • Verified Port Harcourt listings
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                  Select Property
                </label>
                <select
                  value={form.propertyTitle}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      propertyTitle: e.target.value,
                    }))
                  }
                  className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base font-medium text-[#141917] focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                >
                  {PROPERTIES.filter((p) => p.status === 'Available').map(
                    (property) => (
                      <option key={property.id} value={property.title}>
                        {property.title} ({property.priceDisplay})
                      </option>
                    ),
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g. Amaka Nwosu"
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="e.g. +234 803 000 0000"
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                    Inspection Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                    Preferred Time
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, time: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-[#E5E3DC] bg-[#F5F4F0]/60 px-3.5 py-2.5 text-base focus:border-[#13231D] focus:bg-white focus:outline-none sm:text-sm"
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
                className="w-full rounded-full bg-[#13231D] px-5 py-3.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
              >
                Book Free Inspection Now
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
