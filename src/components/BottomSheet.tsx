import type { ReactNode } from 'react'

export default function BottomSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  if (!open) return null
  return (
    <div className="sheet" role="dialog" aria-modal="false">
      <div className="sheet-handle" onClick={onClose} />
      <button className="sheet-close" onClick={onClose} aria-label="Close">
        ✕
      </button>
      {children}
    </div>
  )
}
