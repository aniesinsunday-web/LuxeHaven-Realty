import { ArrowRight, CalendarCheck } from 'lucide-react'
import { COMPANY } from '../data/properties'

const STATS = [
  { value: '12+', label: 'Verified PH Listings' },
  { value: '₦0', label: 'Inspection Fee' },
  { value: '500+', label: 'Happy PH Families' },
]

export default function WhyChooseUs({ onOpenInspection }) {
  return (
    <section id="about" className="border-y border-[#E5E3DC] bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Nexora-exact Split Editorial About & Stats Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Full-bleed Interior Photo with Centered Translucent Action Button */}
          <div className="relative min-h-[340px] overflow-hidden bg-[#13231D] lg:col-span-5 lg:min-h-[460px]">
            <img
              src="https://images.unsplash.com/photo-1776303054657-4d21e2a6ef18?auto=format&fit=crop&w=1200&q=80"
              alt="Modern luxury Port Harcourt interior with POP ceiling and tiled floor"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />

            <button
              type="button"
              onClick={() => onOpenInspection(null)}
              className="group absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2.5 text-white"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/45 bg-black/40 backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-[#13231D]">
                <CalendarCheck className="h-6 w-6 text-white" />
              </span>
              <span className="text-xs font-medium tracking-wider text-white/95">
                Book Free Inspection
              </span>
            </button>
          </div>

          {/* Right Narrative + Vertical Hairline Stats */}
          <div className="grid grid-cols-1 items-center gap-10 bg-[#F5F4F0] px-6 py-12 sm:px-10 md:grid-cols-12 lg:col-span-7 lg:px-14 lg:py-16">
            {/* Center Narrative */}
            <div className="md:col-span-8">
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#646B66] uppercase">
                ABOUT {COMPANY.name}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-normal text-[#141917] sm:text-4xl">
                Building better lives in Port Harcourt
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#545B56]">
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
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#13231D] px-6 py-3 text-xs font-semibold text-white shadow-xs hover:bg-[#0E1A17]"
              >
                <span>Schedule Free Viewing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Right Stats Column matching Nexora 10+ / 25+ / 5,000+ */}
            <div className="grid grid-cols-3 gap-5 border-t border-[#E5E3DC] pt-6 md:col-span-4 md:grid-cols-1 md:gap-7 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl font-normal text-[#141917] sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#646B66]">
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
