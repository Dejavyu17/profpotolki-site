import { useEffect } from 'react'
import { X } from 'lucide-react'
import LeadForm from './LeadForm.jsx'

export default function Modal({ estimate, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      data-testid="modal-overlay"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-modal-title"
        className="animate-modal-in relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200 hover:text-zinc-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <h2 id="lead-modal-title" className="pr-12 text-2xl font-extrabold tracking-tight text-zinc-900">
          Вызвать замерщика
        </h2>
        <p className="mt-2 mb-6 text-sm text-zinc-600">
          Бесплатно, в день обращения. Мастер привезёт образцы полотен и назовёт точную цену.
        </p>

        <LeadForm estimate={estimate} autoFocus />
      </div>
    </div>
  )
}
