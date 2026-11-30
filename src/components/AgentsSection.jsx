import { Building, MessageCircle, Phone } from 'lucide-react'
import { AGENTS, PROPERTIES, buildWhatsAppUrl } from '../data/properties'

export default function AgentsSection({ onFilterByAgent }) {
  return (
    <section id="agents" className="bg-[#F5F4F0] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3.5 sm:gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#646B66] uppercase sm:text-[11px] sm:tracking-[0.24em]">
              OUR PORT HARCOURT TEAM
            </p>
            <h2 className="mt-2 font-serif text-[28px] font-normal text-[#141917] sm:mt-2.5 sm:text-4xl">
              Meet our property advisors
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#646B66] sm:text-sm">
            Speak directly with a registered LuxeHaven Homes advisor — quick
            answers on phone and WhatsApp, seven days a week.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {AGENTS.map((agent) => {
            const listingCount = PROPERTIES.filter(
              (property) => property.agentName === agent.name,
            ).length
            const whatsappHref = buildWhatsAppUrl(
              agent.whatsappNumber,
              `Hello ${agent.name}, I found your profile on LuxeHaven Homes and would like help finding a property in Port Harcourt.`,
            )

            return (
              <div
                key={agent.id}
                className="group overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(19,35,29,0.2)]"
              >
                <div className="relative aspect-[4/3.1] overflow-hidden bg-[#ECEAE4]">
                  <img
                    src={agent.photo}
                    alt={`${agent.name} — ${agent.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-[#141917] shadow-xs">
                    {listingCount} Active{' '}
                    {listingCount === 1 ? 'Listing' : 'Listings'}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-xl font-normal text-[#141917]">
                    {agent.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold tracking-wider text-[#646B66] uppercase">
                    {agent.role}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#646B66]">
                    {agent.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {agent.specialties.map((item) => (
                      <span
                        key={item}
                        className="rounded bg-[#F5F4F0] px-2 py-0.5 text-[10.5px] font-medium text-[#4C544F]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-[#ECEAE4] pt-3.5">
                    <a
                      href={`tel:${agent.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#141917] hover:text-[#646B66]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#C7A977]" />
                      {agent.phone}
                    </a>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#13231D] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#0E1A17]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#C7A977]" />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => onFilterByAgent(agent.name)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#DCDAD2] bg-[#F5F4F0]/60 px-3 py-2.5 text-xs font-semibold text-[#141917] hover:border-[#13231D] hover:bg-white"
                    >
                      <Building className="h-3.5 w-3.5" />
                      Listings
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
