import { createContext, useContext, useState, type ReactNode } from 'react'
import type { PatientRecord } from '../api/synthetiq'

interface GenerationState {
  patients: PatientRecord[]
  count: number
  seed: number
  setGeneration: (patients: PatientRecord[], count: number, seed: number) => void
}

const GenerationContext = createContext<GenerationState | null>(null)

export function GenerationProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<PatientRecord[]>([])
  const [count, setCount] = useState(0)
  const [seed, setSeed] = useState(42)

  const setGeneration = (p: PatientRecord[], c: number, s: number) => {
    setPatients(p)
    setCount(c)
    setSeed(s)
  }

  return (
    <GenerationContext.Provider value={{ patients, count, seed, setGeneration }}>
      {children}
    </GenerationContext.Provider>
  )
}

export function useGeneration() {
  const ctx = useContext(GenerationContext)
  if (!ctx) throw new Error('useGeneration must be used within GenerationProvider')
  return ctx
}
