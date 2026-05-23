from typing import Literal

from pydantic import BaseModel, Field


class GenerateRequest(BaseModel):
    count: int = Field(ge=1, le=50, description="Max 50 in free version")
    seed: int = Field(default=42, description="Reproducibility seed")


class PatientRecord(BaseModel):
    id: str
    nhs_number: str
    age: int
    sex: Literal["M", "F"]
    diagnosis: str
    icd10_code: str
    ethnicity: str
    postcode_area: str
    gp_code: str
    generated_at: str


class GenerateResponse(BaseModel):
    patients: list[PatientRecord]
    count: int
    seed: int
    generated_at: str
    fhir_available: bool = True
    note: str = "FHIR export includes Patient, Condition, and Observation resources"
