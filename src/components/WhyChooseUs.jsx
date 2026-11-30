import { ArrowRight, CalendarCheck } from 'lucide-react'
import { COMPANY } from '../data/properties'

const STATS = [
  { value: '12+', label: 'Verified Listings' },
  { value: '₦0', label: 'Inspection Fee' },
  { value: '500+', label: 'Happy Families' },
]

export default function WhyChooseUs({ onOpenInspection }) {
  return (
    <section id="about" className="border-y border-[#E5E3DC] bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Full-bleed Interior Photo */}
          <div className="relative min-h-[250px] overflow-hidden bg-[#13231D] sm:min-h-[340px] lg:col-span-5 lg:min-h-[460px]">
            <img
              src="https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1200&q=80"
              alt="Modern luxury Port Harcourt interior with POP ceiling and tiled floor"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/32" />

            <button
              type="button"
              onClick={() => onOpenInspection(null)}
              className="group absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-white"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/45 bg-black/40 backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-[#13231D] sm:h-16 sm:w-16">
                <CalendarCheck className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </span>
              <span className="whitespace-nowrap text-xs font-medium tracking-wider text-white/95">
                Book Free Inspection
              </span>
            </button>
          </div>

          {/* Right Narrative + Stats */}
          <div className="grid grid-cols-1 items-center gap-8 bg-[#F5F4F0] px-4 py-10 sm:px-8 sm:py-12 md:grid-cols-12 md:gap-10 lg:col-span-7 lg:px-14 lg:py-16">
            <div className="md:col-span-8">
              <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#646B66] uppercase sm:text-[11px] sm:tracking-[0.24em]">
                ABOUT {COMPANY.name}
              </p>
              <h2 className="mt-2.5 font-serif text-[28px] leading-[1.12] font-normal text-[#141917] sm:mt-3 sm:text-4xl">
                Building better lives in Port Harcourt
              </h2>
              <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#545B56] sm:mt-4 sm:text-sm">
                We believe a home is more than a structure — it is the
                foundation for peace of mind. From our office at{' '}
                <span className="font-medium text-[#141917]">
                  {COMPANY.office}
                </span>{' '}
                ({COMPANY.rcNumber}), LuxeHaven Homes connects families and
                investors to 100% verified properties across Rivers State.
              </p>

              <button
                type="button"
                onClick={() => onOpenInspection(null)}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#13231D] px-6 py-3 text-xs font-semibold text-white shadow-xs hover:bg-[#0E1A17] sm:mt-7"
              >
                <span>Schedule Free Viewing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Stats Row/Column */}
            <div className="grid grid-cols-3 gap-3 border-t border-[#E5E3DC] pt-6 md:col-span-4 md:grid-cols-1 md:gap-7 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl font-normal text-[#141917] sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-tight font-medium text-[#646B66]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
