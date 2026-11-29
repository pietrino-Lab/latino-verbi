import type { ReactNode } from 'react'

interface ChipProps {
  selezionato: boolean
  onClick: () => void
  disabled?: boolean
  children: ReactNode
}

// Pulsante toggle grande, comodo da toccare, usato per tutte le selezioni
// multiple delle impostazioni (modo, tempo, diatesi, coniugazione, verbi...).
export function Chip({ selezionato, onClick, disabled, children }: ChipProps) {
  return (
    <button
      type="button"
      className={`chip${selezionato ? ' chip-selezionato' : ''}`}
      aria-pressed={selezionato}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
