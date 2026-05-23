import { useEffect, useState } from 'react'
import { useGeneration } from '../context/GenerationContext'
import { clearHistory, loadHistory, type HistoryEntry } from '../utils/historyStorage'

export default function HistoryPage() {
  const { setGeneration } = useGeneration()
  const [entries, setEntries] = useState<HistoryEntry[]>([])

  useEffect(() => {
    setEntries(loadHistory())
  }, [])

  const handleClear = () => {
    clearHistory()
    setEntries([])
  }

  const handleRestore = (entry: HistoryEntry) => {
    setGeneration(entry.patients, entry.count, entry.seed)
  }

  return (
    <div className="max-w-4xl space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
            History
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Last 3 generations stored in localStorage (<code className="font-mono-nhs text-xs">synthetiq_history</code>).
          </p>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-sm text-red-600 hover:underline"
          >
            Clear history
          </button>
        )}
      </div>

      {entries.length === 0 && (
        <p className="text-sm text-slate-500">No generations saved yet. Generate patients to build history.</p>
      )}

      <ul className="space-y-3">
        {entries.map((entry) => (
          <li key={entry.id} className="bg-white border rounded-xl p-4 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-slate-900">
                {entry.count} patients · seed {entry.seed}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {new Date(entry.generatedAt).toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleRestore(entry)}
              className="text-sm text-white px-3 py-1.5 rounded-lg shrink-0"
              style={{ backgroundColor: 'var(--teal-primary)' }}
            >
              Restore
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
