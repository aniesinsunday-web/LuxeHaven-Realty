import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/properties'

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-t border-[#E5E3DC] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3.5 sm:gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#646B66] uppercase sm:text-[11px] sm:tracking-[0.24em]">
              CLIENT STORIES
            </p>
            <h2 className="mt-2 font-serif text-[28px] font-normal text-[#141917] sm:mt-2.5 sm:text-4xl">
              Trusted across Port Harcourt
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#646B66] sm:text-sm">
            Real feedback from families, tenants, and property sellers who
            closed cleanly with LuxeHaven Homes.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E3DC] bg-[#F5F4F0]/60 p-6 transition hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#C7A977]">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#C7A977] text-[#C7A977]"
                      />
                    ))}
                  </div>
                  <span className="text-[10.5px] font-semibold tracking-wider text-[#646B66] uppercase">
                    {item.dealType}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#141917]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-[#E5E3DC] pt-4">
                <img
                  src={item.photo}
                  alt={`${item.author} — ${item.location}`}
                  loading="lazy"
                  className="h-10 w-10 shrink-0 rounded-full border border-[#D8D5CC] object-cover object-top"
                />
                <div>
                  <div className="text-xs font-bold text-[#141917]">
                    {item.author}
                  </div>
                  <div className="text-[11px] text-[#646B66]">
                    {item.location}, Port Harcourt
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
