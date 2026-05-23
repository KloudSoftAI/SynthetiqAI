const HYPERTENSION_PATHWAY = {
  title: 'Hypertension Management Pathway',
  icd10: 'I10',
  description:
    'Static NHS-style care pathway for essential hypertension (demonstration only — not clinical guidance).',
  steps: [
    {
      stage: '1. Identification',
      actions: [
        'BP ≥140/90 mmHg on two occasions (clinic or ABPM/HBPM)',
        'Confirm diagnosis — exclude white-coat hypertension',
        'Assess cardiovascular risk (QRISK3)',
      ],
    },
    {
      stage: '2. Initial assessment',
      actions: [
        'FBC, U&E, eGFR, HbA1c, lipid profile, urinalysis',
        'ECG if indicated (LVH, arrhythmia)',
        'Review medications contributing to raised BP',
        'Lifestyle review: salt, alcohol, weight, exercise',
      ],
    },
    {
      stage: '3. First-line treatment',
      actions: [
        'Age <55: ACE inhibitor (e.g. ramipril) or ARB',
        'Age ≥55 or Black African/Caribbean: CCB (e.g. amlodipine)',
        'Target BP <140/90 (<130/80 if diabetes, CKD, or QRISK ≥10%)',
      ],
    },
    {
      stage: '4. Step-up therapy',
      actions: [
        'Add second agent if target not reached at 4–6 weeks',
        'ACEi/ARB + CCB combination preferred',
        'Consider thiazide-like diuretic as third line',
      ],
    },
    {
      stage: '5. Monitoring & review',
      actions: [
        'Annual BP review and medication adherence check',
        'Repeat U&E annually on ACEi/ARB/diuretic',
        'Refer to secondary care if resistant hypertension (BP uncontrolled on 3 agents)',
      ],
    },
  ],
}

export default function PathwaysPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
          Clinical Pathways
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Static demonstration pathway — hardcoded reference content, not generated.
        </p>
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{HYPERTENSION_PATHWAY.title}</h2>
          <p className="text-sm text-slate-600 mt-1">{HYPERTENSION_PATHWAY.description}</p>
          <span className="inline-block mt-2 text-xs font-mono-nhs px-2 py-1 rounded bg-slate-100">
            ICD-10: {HYPERTENSION_PATHWAY.icd10}
          </span>
        </div>

        <ol className="space-y-4">
          {HYPERTENSION_PATHWAY.steps.map((step) => (
            <li key={step.stage} className="border-l-4 pl-4" style={{ borderColor: 'var(--teal-primary)' }}>
              <h3 className="font-semibold text-slate-800">{step.stage}</h3>
              <ul className="mt-2 space-y-1">
                {step.actions.map((action) => (
                  <li key={action} className="text-sm text-slate-600 flex gap-2">
                    <span style={{ color: 'var(--teal-primary)' }}>•</span>
                    {action}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
