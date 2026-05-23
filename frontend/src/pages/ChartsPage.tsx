import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useGeneration } from '../context/GenerationContext'

const TEAL = '#1D9E75'
const COLORS = ['#1D9E75', '#534AB7', '#7F77DD', '#0F6E56', '#EEEDFE', '#E1F5EE']

export default function ChartsPage() {
  const { patients } = useGeneration()

  const ageData = useMemo(() => {
    const buckets: Record<string, number> = {}
    for (const p of patients) {
      const decade = `${Math.floor(p.age / 10) * 10}s`
      buckets[decade] = (buckets[decade] ?? 0) + 1
    }
    return Object.entries(buckets)
      .map(([range, count]) => ({ range, count }))
      .sort((a, b) => a.range.localeCompare(b.range))
  }, [patients])

  const sexData = useMemo(() => {
    const m = patients.filter((p) => p.sex === 'M').length
    const f = patients.filter((p) => p.sex === 'F').length
    return [
      { name: 'Male', value: m },
      { name: 'Female', value: f },
    ]
  }, [patients])

  const diagnosisData = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const p of patients) {
      counts[p.diagnosis] = (counts[p.diagnosis] ?? 0) + 1
    }
    return Object.entries(counts)
      .map(([diagnosis, count]) => ({ diagnosis, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
  }, [patients])

  const ethnicityData = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const p of patients) {
      counts[p.ethnicity] = (counts[p.ethnicity] ?? 0) + 1
    }
    return Object.entries(counts).map(([ethnicity, count]) => ({ ethnicity, count }))
  }, [patients])

  if (patients.length === 0) {
    return (
      <div className="max-w-4xl space-y-4">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
          Charts
        </h1>
        <p className="text-slate-600 text-sm">
          Generate patients on the Generator tab first to see charts.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
          Charts
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Distribution visualisations for the current generation ({patients.length} patients).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Age distribution">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ageData}>
              <XAxis dataKey="range" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill={TEAL} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sex distribution">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={sexData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {sexData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top diagnoses">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={diagnosisData} layout="vertical">
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="diagnosis" width={100} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="count" fill={TEAL} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ethnicity distribution">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ethnicityData}>
              <XAxis dataKey="ethnicity" tick={{ fontSize: 9 }} angle={-20} textAnchor="end" height={60} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill={TEAL} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-800 mb-3">{title}</h2>
      {children}
    </div>
  )
}
