import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Kid } from './data/types'
import { KIDS } from './data'

/** Whose eyes are we looking through? Persisted per device. */
export type Lens = Kid | 'both'

interface Store {
  lens: Lens
  setLens: (l: Lens) => void
  compare: string[]
  toggleCompare: (id: string) => void
  setCompare: (ids: string[]) => void
}

const Ctx = createContext<Store>({
  lens: 'both',
  setLens: () => {},
  compare: [],
  toggleCompare: () => {},
  setCompare: () => {},
})

function usePersisted<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(v))
  }, [key, v])
  return [v, setV] as const
}

export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLens] = usePersisted<Lens>('lens', 'both')
  const [compare, setCompare] = usePersisted<string[]>('compare', [])
  const toggleCompare = (id: string) =>
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? [...c.slice(1), id] : [...c, id]))
  return <Ctx.Provider value={{ lens, setLens, compare, toggleCompare, setCompare }}>{children}</Ctx.Provider>
}

export const useLens = () => useContext(Ctx)

export function LensSwitch() {
  const { lens, setLens } = useLens()
  const opts: { id: Lens; label: string }[] = [
    { id: 'both', label: 'Both' },
    { id: 'luca', label: `${KIDS.luca.emoji} Luca` },
    { id: 'lipe', label: `${KIDS.lipe.emoji} Lipe` },
  ]
  return (
    <div className="segmented full" role="tablist" aria-label="Show fit for">
      {opts.map((o) => (
        <button key={o.id} role="tab" aria-selected={lens === o.id} onClick={() => setLens(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
