import {
  ArrowRight,
  Building2,
  CalendarClock,
  KeyRound,
  ShieldCheck,
} from 'lucide-react'
import { SERVICES } from '../data/properties'

const SERVICE_ICONS = {
  Rent: KeyRound,
  Sale: Building2,
  Shortlet: CalendarClock,
  Management: ShieldCheck,
}

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#646B66] uppercase sm:text-[11px] sm:tracking-[0.24em]">
              OUR SERVICES
            </p>
            <h2 className="mt-2 font-serif text-[28px] font-normal text-[#141917] sm:mt-2.5 sm:text-4xl">
              End-to-end Port Harcourt realty
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#646B66] sm:text-sm">
            Whether you are renting a flat, purchasing a titled duplex, booking
            an executive shortlet, or managing an investment, LuxeHaven Homes
            handles every detail.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Building2
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E3DC] bg-[#F5F4F0]/55 p-5 transition hover:-translate-y-1 hover:border-[#13231D]/30 hover:bg-white hover:shadow-md sm:p-6"
              >
                <div>
                  <Icon className="h-6 w-6 stroke-[1.5] text-[#13231D]" />
                  <h3 className="mt-5 font-serif text-xl font-normal text-[#141917]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#646B66]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#13231D] hover:text-[#646B66]"
                >
                  <span>{service.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
