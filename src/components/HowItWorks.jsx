import { ArrowRight, CalendarCheck, KeyRound, Search } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    title: 'Browse Properties',
    description:
      'Filter verified flats, duplexes, shortlets, and titled land across Port Harcourt by area, budget, and bedrooms.',
    icon: Search,
    cta: 'Explore Listings',
    action: 'browse',
  },
  {
    number: '02',
    title: 'Book Free Inspection',
    description:
      'Pick a convenient date online or message an agent on WhatsApp. Inspect on-site at ₦0 viewing fee before committing.',
    icon: CalendarCheck,
    cta: 'Schedule Viewing',
    action: 'inspect',
  },
  {
    number: '03',
    title: 'Pay & Move In',
    description:
      'Complete transparent documentation with verified landlords or title holders, pay safely, and collect your keys fast.',
    icon: KeyRound,
    cta: 'Speak With Us',
    action: 'contact',
  },
]

export default function HowItWorks({ onBrowse, onOpenInspection, onContact }) {
  const handleAction = (action) => {
    if (action === 'browse') onBrowse()
    if (action === 'inspect') onOpenInspection(null)
    if (action === 'contact') onContact()
  }

  return (
    <section id="how-it-works" className="bg-[#0E1A17] py-12 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3.5 sm:gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#C7A977] uppercase sm:text-[11px] sm:tracking-[0.24em]">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 font-serif text-[28px] font-normal text-white sm:mt-2.5 sm:text-4xl">
              Three steps to your new home
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#B4BEB8] sm:text-sm">
            Clear pricing, physical verification, and zero hidden agent fees
            from first click to key handover.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-white/12 border-y border-white/12 sm:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="flex flex-col justify-between py-6 sm:py-8 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-[#C7A977]">
                      {step.number}
                    </span>
                    <Icon className="h-5 w-5 stroke-[1.5] text-white/75" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-normal text-white">
                    {step.number.replace(/^0/, '')}. {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#B4BEB8]">
                    {step.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAction(step.action)}
                  className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-semibold text-white hover:text-[#C7A977]"
                >
                  <span>{step.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
