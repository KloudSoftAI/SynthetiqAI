export default function ApiDocsPage() {
  const base = 'http://localhost:8002'

  const examples = [
    {
      title: 'Health check',
      curl: `curl ${base}/api/health`,
    },
    {
      title: 'Login (demo credentials)',
      curl: `curl -X POST ${base}/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"username":"demo","password":"demo"}'`,
    },
    {
      title: 'Generate patients (requires token)',
      curl: `curl -X POST ${base}/api/generate \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -d '{"count":10,"seed":42}'`,
    },
    {
      title: 'Public sample (5 patients, no auth)',
      curl: `curl ${base}/api/generate/sample`,
    },
    {
      title: 'FHIR export — Patient + Condition + Observation',
      curl: `curl -X POST ${base}/api/export/fhir \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -d '{"count":5,"seed":42}'`,
    },
  ]

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
          API Documentation
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          curl examples for all SynthetiqAI Free endpoints. Max 50 patients per request.
        </p>
      </div>

      <div className="space-y-4">
        {examples.map((ex) => (
          <div key={ex.title} className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-2 border-b bg-slate-50">
              <h2 className="text-sm font-semibold text-slate-800">{ex.title}</h2>
            </div>
            <pre className="p-4 text-xs font-mono-nhs overflow-x-auto text-slate-800 bg-slate-900 text-green-300">
              {ex.curl}
            </pre>
          </div>
        ))}
      </div>

      <div
        className="rounded-lg p-4 text-sm border"
        style={{ backgroundColor: 'var(--teal-fill)', color: 'var(--teal-hover)' }}
      >
        <strong>Endpoints:</strong> POST /api/auth/login · POST /api/generate · GET /api/generate/sample · POST /api/export/fhir · GET /api/health
      </div>
    </div>
  )
}
