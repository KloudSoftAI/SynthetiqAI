import os

from fastapi.testclient import TestClient

os.environ.setdefault("SYNTHETIQ_JWT_SECRET", "test-secret-key-for-jwt-signing-32c")

from main import app  # noqa: E402
from services.fhir_builder import build_fhir_bundle
from services.patient_generator import DIAGNOSES, generate_patients

client = TestClient(app)


def test_generate_one_patient():
    patients = generate_patients(1, 42)
    assert len(patients) == 1
    assert patients[0].icd10_code
    assert patients[0].gp_code


def test_generate_fifty_patients():
    patients = generate_patients(50, 42)
    assert len(patients) == 50


def test_reproducibility():
    a = generate_patients(5, 42)
    b = generate_patients(5, 42)
    assert [p.model_dump(exclude={"generated_at"}) for p in a] == [
        p.model_dump(exclude={"generated_at"}) for p in b
    ]


def test_ages_in_range():
    patients = generate_patients(20, 99)
    for p in patients:
        assert 0 <= p.age <= 100


def test_sex_values():
    patients = generate_patients(20, 7)
    for p in patients:
        assert p.sex in ("M", "F")


def test_diagnoses_from_list():
    patients = generate_patients(30, 123)
    for p in patients:
        assert p.diagnosis in DIAGNOSES


def test_fhir_bundle_has_three_resources():
    patient = generate_patients(1, 42)[0]
    bundle = build_fhir_bundle(patient)
    types = {r["resourceType"] for r in bundle}
    assert types == {"Patient", "Condition", "Observation"}
