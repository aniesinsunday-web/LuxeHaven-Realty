import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Heart,
  Menu,
  MessageCircle,
  Search,
  X,
} from 'lucide-react'
import { COMPANY, buildWhatsAppUrl } from '../data/properties'

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Properties', href: '#listings' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Agents', href: '#agents' },
  { label: 'Contact', href: '#contact' },
]

function BrandLogo() {
  return (
    <span className="flex items-center gap-3">
      <svg
        viewBox="0 0 36 36"
        className="h-9 w-9 shrink-0 text-white"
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
      <span className="text-left">
        <span className="block text-[15px] leading-none font-bold tracking-[0.22em] text-white uppercase">
          LUXEHAVEN
        </span>
        <span className="mt-1 block text-[8.5px] font-medium tracking-[0.24em] text-[#B4BEB8] uppercase">
          HOMES • PORT HARCOURT
        </span>
      </span>
    </span>
  )
}

export default function Navbar({
  savedCount,
  onOpenSaved,
  onOpenInspection,
  onNavigateHome,
  isDetailView,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    if (isDetailView) {
      onNavigateHome(href)
    }
  }

  const whatsappHref = buildWhatsAppUrl(
    COMPANY.whatsappNumber,
    'Hello LuxeHaven Homes, I would like to enquire about available properties in Port Harcourt.',
  )

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled || isDetailView
          ? 'border-b border-white/10 bg-[#0E1A17]/95 shadow-lg backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0E1A17]/85 via-[#0E1A17]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigateHome('#top')}
          className="transition hover:opacity-90"
        >
          <BrandLogo />
        </button>

        {/* Center Nav Links */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`relative text-[13px] font-medium transition hover:text-white ${
                idx === 0 && !isDetailView
                  ? 'text-white after:absolute after:-bottom-1.5 after:left-0 after:h-[1.5px] after:w-full after:bg-white'
                  : 'text-[#C6CFC9]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls matching Nexora */}
        <div className="flex items-center gap-3">
          <a
            href="#listings"
            onClick={() => handleNavClick('#listings')}
            aria-label="Search properties"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-[#D5DDD8] hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            <Search className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenSaved}
            aria-label={`Open saved properties (${savedCount})`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#D5DDD8] hover:bg-white/10 hover:text-white"
          >
            <Heart
              className={`h-4 w-4 ${
                savedCount > 0 ? 'fill-[#C7A977] text-[#C7A977]' : ''
              }`}
            />
            {savedCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C7A977] px-1 text-[10px] font-bold text-[#0E1A17]">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenInspection(null)}
            className="hidden h-10 items-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#13231D] shadow-sm hover:bg-[#F5F4F0] sm:inline-flex"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-fade-in border-t border-white/10 bg-[#0E1A17] px-4 py-5 shadow-2xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#D5DDD8] hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenInspection(null)
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#13231D]"
            >
              Get in Touch / Book Inspection
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-[#C7A977]" />
              WhatsApp {COMPANY.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
