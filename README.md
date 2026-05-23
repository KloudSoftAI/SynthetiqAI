# SynthetiqAI Free

**Reproducible synthetic patient data generator** — AGPL-3.0 freeware showcasing NHS-aligned synthetic clinical data expertise.

Author: **David Okafor** / [Bluesky IO Limited](https://strategicai.app)

---

## Overview

SynthetiqAI Free generates fully synthetic patient records using a statistical engine (LCG + Box-Muller). Outputs include JSON, CSV, and FHIR R4 bundles (Patient, Condition, Observation).

| Layer | Technologies |
|-------|--------------|
| Backend | Python 3.12, FastAPI, uv, Pydantic, JWT, slowapi |
| Frontend | React 18+, TypeScript, Vite, Tailwind CSS, Recharts |
| Infra | Docker, nginx |

**Ports:** Frontend `:5174`, Backend `:8002`

## Quick start

### Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/)
- Node.js 20+

### 1. Configure

```bash
cp .env.example .env
# Edit SYNTHETIQ_JWT_SECRET in .env
```

### 2. Run backend

```bash
cd backend && uv sync && uv run uvicorn main:app --reload --port 8002
```

### 3. Run frontend

```bash
cd frontend && npm install && npm run dev
```

Open **http://localhost:5174** — login with **demo** / **demo**

## Freeware limits

| Feature | Freeware | Premium |
|---------|----------|---------|
| Patients per batch | Max 50 | Unlimited |
| FHIR export | Patient + Condition + Observation | Full R4 bundle |
| Reproducibility | Seed-based LCG | Advanced distributions |

## Testing

```bash
cd backend && uv run pytest -v
```

## Licence

**AGPL-3.0** — commercial use without open-sourcing requires a licence from Bluesky IO.

## Disclaimer

Generates **fully synthetic** records for demonstration only — not for clinical use.
