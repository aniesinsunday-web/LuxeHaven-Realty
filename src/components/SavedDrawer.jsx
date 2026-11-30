import { ArrowRight, Heart, Trash2, X } from 'lucide-react'

export default function SavedDrawer({
  isOpen,
  savedProperties,
  onClose,
  onSelectProperty,
  onRemove,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A1310]/65 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#F5F4F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E3DC] bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-4.5 w-4.5 fill-[#C7A977] text-[#C7A977]" />
            <h3 className="font-serif text-lg font-normal text-[#141917]">
              Saved Properties ({savedProperties.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved properties"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#646B66] hover:bg-[#F5F4F0]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {savedProperties.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Heart className="h-10 w-10 text-[#D0CEC6]" />
              <p className="mt-3 font-serif text-lg font-normal text-[#141917]">
                No saved homes yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#646B66]">
                Tap the heart icon on any listing to shortlist your favorite
                Port Harcourt properties and compare them anytime.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {savedProperties.map((property) => (
                <div
                  key={property.id}
                  className="flex gap-3 rounded-xl border border-[#E5E3DC] bg-white p-3 hover:border-[#13231D]/40"
                >
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-20 w-24 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#13231D]">
                        {property.priceDisplay}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onSelectProperty(property)
                        }}
                        className="mt-0.5 text-left text-sm font-semibold text-[#141917] hover:underline"
                      >
                        {property.title}
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onSelectProperty(property)
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#13231D] hover:underline"
                      >
                        View Details
                        <ArrowRight className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(property)}
                        aria-label={`Remove ${property.title}`}
                        className="rounded-full p-1.5 text-[#8A908B] hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
