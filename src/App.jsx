import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AgentsSection from './components/AgentsSection'
import ContactFooter from './components/ContactFooter'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import InspectionModal from './components/InspectionModal'
import ListingsSection from './components/ListingsSection'
import Navbar from './components/Navbar'
import PropertyDetailPage from './components/PropertyDetailPage'
import SavedDrawer from './components/SavedDrawer'
import ServicesSection from './components/ServicesSection'
import TestimonialsSection from './components/TestimonialsSection'
import Toast from './components/Toast'
import WhyChooseUs from './components/WhyChooseUs'
import { PROPERTIES, matchesPriceRange } from './data/properties'

const INITIAL_FILTERS = {
  location: 'All',
  type: 'All',
  priceRange: 'all',
  beds: 'all',
  onlyAvailable: false,
  agentName: 'All',
  query: '',
  sort: 'featured',
}

function getPropertyFromHash() {
  const match = window.location.hash.match(/^#property\/(\d+)$/)
  if (!match) return null
  const id = Number(match[1])
  return PROPERTIES.find((item) => item.id === id) || null
}

function loadSavedIds() {
  try {
    const raw = window.localStorage.getItem('luxehaven_saved_ids')
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function App() {
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [selectedProperty, setSelectedProperty] = useState(getPropertyFromHash)
  const [savedIds, setSavedIds] = useState(loadSavedIds)
  const [savedOpen, setSavedOpen] = useState(false)
  const [inspectionModal, setInspectionModal] = useState({
    open: false,
    property: null,
  })
  const [contactService, setContactService] = useState('Rentals')
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  const showToast = useCallback((message) => {
    setToastMessage(message)
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('')
    }, 3500)
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      const prop = getPropertyFromHash()
      setSelectedProperty(prop)
      if (prop) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'luxehaven_saved_ids',
        JSON.stringify(savedIds),
      )
    } catch {
      // ignore storage errors
    }
  }, [savedIds])

  const filteredProperties = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    const list = PROPERTIES.filter((property) => {
      if (filters.type !== 'All' && property.type !== filters.type) {
        return false
      }
      if (
        filters.location !== 'All' &&
        property.location !== filters.location
      ) {
        return false
      }
      if (!matchesPriceRange(property.priceValue, filters.priceRange)) {
        return false
      }
      if (filters.beds === 'land') {
        if (!property.isLand) return false
      } else if (filters.beds !== 'all') {
        const minBeds = Number(filters.beds)
        if (property.isLand || property.beds < minBeds) return false
      }
      if (filters.onlyAvailable && property.status !== 'Available') {
        return false
      }
      if (
        filters.agentName !== 'All' &&
        property.agentName !== filters.agentName
      ) {
        return false
      }
      if (query) {
        const haystack = [
          property.title,
          property.location,
          property.type,
          property.description,
          property.agentName,
          ...property.features,
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })

    if (filters.sort === 'price-asc') {
      return [...list].sort((a, b) => a.priceValue - b.priceValue)
    }
    if (filters.sort === 'price-desc') {
      return [...list].sort((a, b) => b.priceValue - a.priceValue)
    }
    return list
  }, [filters])

  const savedProperties = useMemo(
    () => PROPERTIES.filter((property) => savedIds.includes(property.id)),
    [savedIds],
  )

  const handleFilterChange = (partial) => {
    setFilters((prev) => ({ ...prev, ...partial }))
  }

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS)
    showToast('Filters reset — showing all 12 Port Harcourt listings.')
  }

  const scrollToSection = (sectionId) => {
    const id = sectionId.replace(/^#/, '')
    window.requestAnimationFrame(() => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }

  const handleNavigateHome = (targetHash = '#top') => {
    setSelectedProperty(null)
    if (window.location.hash.startsWith('#property/')) {
      window.history.pushState(null, '', targetHash)
    }
    scrollToSection(targetHash)
  }

  const handleSelectProperty = (property) => {
    setSelectedProperty(property)
    window.history.pushState(null, '', `#property/${property.id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleToggleSave = (property) => {
    setSavedIds((prev) => {
      const exists = prev.includes(property.id)
      if (exists) {
        showToast(`Removed "${property.title}" from saved homes.`)
        return prev.filter((id) => id !== property.id)
      }
      showToast(`Saved "${property.title}" to your shortlist.`)
      return [...prev, property.id]
    })
  }

  const handleSelectService = (service) => {
    if (service.filterType) {
      setSelectedProperty(null)
      setFilters({ ...INITIAL_FILTERS, type: service.filterType })
      if (window.location.hash.startsWith('#property/')) {
        window.history.pushState(null, '', '#listings')
      }
      scrollToSection('#listings')
      showToast(`Showing ${service.title} in Port Harcourt.`)
    } else {
      setSelectedProperty(null)
      setContactService('Property Management')
      if (window.location.hash.startsWith('#property/')) {
        window.history.pushState(null, '', '#contact')
      }
      scrollToSection('#contact')
      showToast('Enquiry form ready for Property Management.')
    }
  }

  const handleFilterByAgent = (agentName) => {
    setSelectedProperty(null)
    setFilters({ ...INITIAL_FILTERS, agentName })
    scrollToSection('#listings')
    showToast(`Showing listings managed by ${agentName}.`)
  }

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141917]">
      <Navbar
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenInspection={(property) =>
          setInspectionModal({ open: true, property })
        }
        onNavigateHome={handleNavigateHome}
        isDetailView={Boolean(selectedProperty)}
      />

      {selectedProperty ? (
        <PropertyDetailPage
          key={selectedProperty.id}
          property={selectedProperty}
          onBack={() => handleNavigateHome('#listings')}
          onSelectProperty={handleSelectProperty}
          isSaved={savedIds.includes(selectedProperty.id)}
          onToggleSave={handleToggleSave}
          onNotify={showToast}
        />
      ) : (
        <main>
          <Hero
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearchSubmit={() => scrollToSection('#listings')}
            onOpenInspection={(property) =>
              setInspectionModal({ open: true, property })
            }
            totalCount={filteredProperties.length}
          />

          <ListingsSection
            properties={filteredProperties}
            totalListingsCount={PROPERTIES.length}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            onSelectProperty={handleSelectProperty}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
          />

          <WhyChooseUs
            onOpenInspection={(property) =>
              setInspectionModal({ open: true, property })
            }
          />

          <ServicesSection onSelectService={handleSelectService} />

          <HowItWorks
            onBrowse={() => scrollToSection('#listings')}
            onOpenInspection={(property) =>
              setInspectionModal({ open: true, property })
            }
            onContact={() => scrollToSection('#contact')}
          />

          <AgentsSection onFilterByAgent={handleFilterByAgent} />

          <TestimonialsSection />
        </main>
      )}

      <ContactFooter
        selectedService={contactService}
        onSelectedServiceChange={setContactService}
        isDetailView={Boolean(selectedProperty)}
        onOpenInspection={(property) =>
          setInspectionModal({ open: true, property })
        }
        onNavigateSection={(href) => {
          if (selectedProperty) {
            handleNavigateHome(href)
          } else {
            scrollToSection(href)
          }
        }}
        onNotify={showToast}
      />

      <InspectionModal
        key={inspectionModal.property?.id || 'general-inspection'}
        isOpen={inspectionModal.open}
        initialProperty={inspectionModal.property}
        onClose={() => setInspectionModal({ open: false, property: null })}
        onNotify={showToast}
      />

      <SavedDrawer
        isOpen={savedOpen}
        savedProperties={savedProperties}
        onClose={() => setSavedOpen(false)}
        onSelectProperty={handleSelectProperty}
        onRemove={handleToggleSave}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  )
}
