import { useEffect, useState } from 'react'
import { getSamplePatients, type PatientRecord } from '../api/synthetiq'

interface Props {
  onLogin: () => void
}

export default function LandingPage({ onLogin }: Props) {
  const [samples, setSamples] = useState<PatientRecord[]>([])

  useEffect(() => {
    getSamplePatients()
      .then((r) => setSamples(r.data.patients))
      .catch(() => setSamples([]))
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--teal-fill)' }}>
      <div className="max-w-4xl mx-auto p-8 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--teal-hover)' }}>
            SynthetiqAI Free
          </h1>
          <p className="text-slate-700 leading-relaxed">
            Synthetic healthcare data lets NHS teams, researchers, and vendors test systems
            without real patient information. SynthetiqAI generates statistically realistic
            patient records using a deterministic LCG + Box-Muller engine — same seed, same
            output, every time.
          </p>
        </header>

        {samples.length > 0 && (
          <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
            <h2 className="font-semibold" style={{ color: 'var(--teal-hover)' }}>
              Sample patients (seed=42, n=5)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-100 text-left">
                  <tr>
                    <th className="p-2">NHS Number</th>
                    <th className="p-2">Age</th>
                    <th className="p-2">Sex</th>
                    <th className="p-2">Diagnosis</th>
                    <th className="p-2">ICD-10</th>
                  </tr>
                </thead>
                <tbody>
                  {samples.map((p) => (
                    <tr key={p.id} className="border-t">
                      <td className="p-2 font-mono-nhs text-xs">{p.nhs_number}</td>
                      <td className="p-2">{p.age}</td>
                      <td className="p-2">{p.sex}</td>
                      <td className="p-2">{p.diagnosis}</td>
                      <td className="p-2 font-mono-nhs text-xs">{p.icd10_code}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="bg-white/80 rounded-lg p-4 text-sm text-slate-600 border">
          Pure Python statistical engine — no ML, GPU, or external APIs. Up to 50 patients
          per generation with FHIR export (Patient + Condition + Observation).
        </div>

        <button
          type="button"
          onClick={onLogin}
          className="text-white px-6 py-2.5 rounded-lg font-medium"
          style={{ backgroundColor: 'var(--teal-primary)' }}
        >
          Sign in to generate
        </button>
      </div>
    </div>
  )
}
