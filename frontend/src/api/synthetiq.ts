import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '' })

export interface PatientRecord {
  id: string
  nhs_number: string
  age: number
  sex: 'M' | 'F'
  diagnosis: string
  icd10_code: string
  ethnicity: string
  postcode_area: string
  gp_code: string
  generated_at: string
}

export interface GenerateResponse {
  patients: PatientRecord[]
  count: number
  seed: number
  generated_at: string
}

export interface SampleResponse {
  patients: PatientRecord[]
  count: number
  seed: number
}

export interface FhirExportResponse {
  resources: Record<string, unknown>[]
  resource_types: string[]
}

export const login = (username: string, password: string) =>
  api.post<{ access_token: string; token_type: string }>('/api/auth/login', {
    username,
    password,
  })

export const generatePatients = (count: number, seed: number, token: string) =>
  api.post<GenerateResponse>(
    '/api/generate',
    { count, seed },
    { headers: { Authorization: `Bearer ${token}` } },
  )

export const exportFhir = (count: number, seed: number, token: string) =>
  api.post<FhirExportResponse>(
    '/api/export/fhir',
    { count, seed },
    { headers: { Authorization: `Bearer ${token}` } },
  )

export const getSamplePatients = () =>
  api.get<SampleResponse>('/api/generate/sample')

export function patientsToCsv(patients: PatientRecord[]): string {
  const headers = [
    'id',
    'nhs_number',
    'age',
    'sex',
    'diagnosis',
    'icd10_code',
    'ethnicity',
    'postcode_area',
    'gp_code',
    'generated_at',
  ]
  const rows = patients.map((p) =>
    headers.map((h) => {
      const val = String(p[h as keyof PatientRecord] ?? '')
      return val.includes(',') ? `"${val}"` : val
    }).join(','),
  )
  return [headers.join(','), ...rows].join('\n')
}
