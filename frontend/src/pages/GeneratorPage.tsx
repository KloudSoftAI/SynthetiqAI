import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useGeneration } from '../context/GenerationContext'
import {
  exportFhir,
  generatePatients,
  patientsToCsv,
} from '../api/synthetiq'
import { saveToHistory } from '../utils/historyStorage'

export default function GeneratorPage() {
  const { token } = useAuth()
  const { patients, setGeneration } = useGeneration()
  const [count, setCount] = useState(10)
  const [seed, setSeed] = useState(42)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!token) return
    setError(null)
    setLoading(true)
    try {
      const { data } = await generatePatients(count, seed, token)
      setGeneration(data.patients, data.count, data.seed)
      saveToHistory({
        count: data.count,
        seed: data.seed,
        generatedAt: data.generated_at,
        patients: data.patients,
      })
    } catch {
      setError('Generation failed. Please retry.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token && patients.length === 0) handleGenerate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const randomiseSeed = () => setSeed(Math.floor(Math.random() * 1_000_000))

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(patients, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `synthetiq-patients-seed-${seed}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadCsv = () => {
    const blob = new Blob([patientsToCsv(patients)], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `synthetiq-patients-seed-${seed}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleFhirExport = async () => {
    if (!token) return
    setError(null)
    setLoading(true)
    try {
      const { data } = await exportFhir(count, seed, token)
      const blob = new Blob([JSON.stringify(data.resources, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `synthetiq-fhir-seed-${seed}.json`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setError('FHIR export failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
          Patient Generator
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Reproducible synthetic NHS patients — LCG + Box-Muller engine (max 50).
        </p>
      </div>

      <div
        className="rounded-lg p-4 text-sm border"
        style={{ backgroundColor: 'var(--teal-fill)', color: 'var(--teal-hover)' }}
      >
        Same seed always produces identical patients. No ML, GPU, or external APIs.
      </div>

      <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
        <div>
          <label className="text-sm font-medium text-slate-700">
            Patients (max 50): {count}
          </label>
          <input
            type="range"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full mt-2 accent-[var(--teal-primary)]"
          />
        </div>

        <div className="flex items-end gap-2">
          <div className="flex-1">
            <label className="text-sm font-medium text-slate-700">Seed</label>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(Number(e.target.value))}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>
          <button
            type="button"
            onClick={randomiseSeed}
            className="px-4 py-2 border rounded-lg text-sm hover:bg-slate-50"
          >
            Randomise
          </button>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="text-white px-6 py-2 rounded-lg disabled:opacity-50"
          style={{ backgroundColor: 'var(--teal-primary)' }}
        >
          {loading ? 'Generating…' : 'Generate'}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {patients.length > 0 && (
        <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-left">
                <tr>
                  <th className="p-3">NHS Number</th>
                  <th className="p-3">Age</th>
                  <th className="p-3">Sex</th>
                  <th className="p-3">Diagnosis</th>
                  <th className="p-3">ICD-10</th>
                  <th className="p-3">Ethnicity</th>
                  <th className="p-3">Postcode</th>
                  <th className="p-3">GP Code</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-3 font-mono-nhs text-xs">{p.nhs_number}</td>
                    <td className="p-3">{p.age}</td>
                    <td className="p-3">{p.sex}</td>
                    <td className="p-3">{p.diagnosis}</td>
                    <td className="p-3 font-mono-nhs text-xs">{p.icd10_code}</td>
                    <td className="p-3">{p.ethnicity}</td>
                    <td className="p-3">{p.postcode_area}</td>
                    <td className="p-3 font-mono-nhs text-xs">{p.gp_code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 flex flex-wrap gap-2 border-t">
            <button
              type="button"
              onClick={downloadJson}
              className="text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg"
            >
              Download JSON
            </button>
            <button
              type="button"
              onClick={downloadCsv}
              className="text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg"
            >
              Download CSV
            </button>
            <button
              type="button"
              onClick={handleFhirExport}
              disabled={loading}
              className="text-sm px-3 py-1.5 rounded-lg text-white disabled:opacity-50"
              style={{ backgroundColor: 'var(--teal-primary)' }}
            >
              FHIR Export
            </button>
            <span className="text-xs text-slate-500 self-center">
              FHIR includes Patient + Condition + Observation
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
