const STORAGE_KEY = 'synthetiq_history'
const MAX_HISTORY = 3

export interface HistoryEntry {
  id: string
  count: number
  seed: number
  generatedAt: string
  patients: import('../api/synthetiq').PatientRecord[]
}

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as HistoryEntry[]
  } catch {
    return []
  }
}

export function saveToHistory(entry: Omit<HistoryEntry, 'id'>): HistoryEntry[] {
  const id = `${entry.seed}-${Date.now()}`
  const full: HistoryEntry = { ...entry, id }
  const updated = [full, ...loadHistory()].slice(0, MAX_HISTORY)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY)
}
