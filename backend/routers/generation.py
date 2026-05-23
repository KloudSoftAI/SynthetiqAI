from datetime import UTC, datetime

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel

from core.auth import create_access_token, get_current_user, verify_demo_credentials
from core.rate_limit import AI_LIMIT, limiter
from models.generation_models import GenerateRequest, GenerateResponse, PatientRecord
from services.fhir_builder import build_fhir_bundle
from services.patient_generator import generate_patients

router = APIRouter()

MAX_PATIENTS = 50
SAMPLE_COUNT = 5


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class FhirExportResponse(BaseModel):
    resources: list[dict]
    resource_types: list[str] = ["Patient", "Condition", "Observation"]
    note: str = "FHIR export includes Patient, Condition, and Observation per patient"


class SampleResponse(BaseModel):
    patients: list[PatientRecord]
    count: int
    seed: int


@router.post("/auth/login", response_model=TokenResponse)
@limiter.limit("10/minute")
async def login(request: Request, body: LoginRequest):
    if not verify_demo_credentials(body.username, body.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token({"sub": body.username})
    return TokenResponse(access_token=token)


@router.post("/generate", response_model=GenerateResponse)
@limiter.limit(AI_LIMIT)
async def post_generate(
    request: Request,
    body: GenerateRequest,
    user: dict = Depends(get_current_user),
):
    _ = user
    if body.count > MAX_PATIENTS:
        raise HTTPException(
            status_code=422,
            detail=f"Free version limited to {MAX_PATIENTS} patients per generation.",
        )
    patients = generate_patients(body.count, body.seed)
    return GenerateResponse(
        patients=patients,
        count=len(patients),
        seed=body.seed,
        generated_at=datetime.now(UTC).isoformat(),
    )


@router.get("/generate/sample", response_model=SampleResponse)
async def get_sample():
    patients = generate_patients(SAMPLE_COUNT, 42)
    return SampleResponse(patients=patients, count=SAMPLE_COUNT, seed=42)


@router.post("/export/fhir", response_model=FhirExportResponse)
@limiter.limit(AI_LIMIT)
async def post_export_fhir(
    request: Request,
    body: GenerateRequest,
    user: dict = Depends(get_current_user),
):
    _ = user
    if body.count > MAX_PATIENTS:
        raise HTTPException(
            status_code=422,
            detail=f"Free version limited to {MAX_PATIENTS} patients.",
        )
    patients = generate_patients(body.count, body.seed)
    resources: list[dict] = []
    for p in patients:
        resources.extend(build_fhir_bundle(p))
    return FhirExportResponse(resources=resources)
