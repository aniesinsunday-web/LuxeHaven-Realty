import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ message, onClose }) {
  if (!message) return null

  return (
    <div className="fixed bottom-20 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:bottom-6 sm:w-auto animate-fade-in-up">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#13231D] px-4 py-3 text-xs font-semibold text-white shadow-2xl sm:rounded-full sm:px-5">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C7A977]" />
          <span>{message}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="ml-1 shrink-0 rounded-full p-0.5 text-[#B4BEB8] hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
