"""FHIR R4 Patient, Condition, and Observation builder."""

from datetime import date

from models.generation_models import PatientRecord


def build_fhir_patient(patient: PatientRecord) -> dict:
    birth_year = date.today().year - patient.age
    birth_date = f"{birth_year}-06-15"

    return {
        "resourceType": "Patient",
        "id": patient.id,
        "meta": {
            "tag": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationValue",
                    "code": "SYNTHETIC",
                    "display": "Synthetic data",
                }
            ]
        },
        "identifier": [
            {
                "system": "https://fhir.nhs.uk/Id/nhs-number",
                "value": patient.nhs_number,
            },
            {
                "system": "https://fhir.nhs.uk/Id/ods-organization-code",
                "value": patient.gp_code,
            },
        ],
        "name": [{"use": "official", "family": "SYNTHETIC", "given": ["PATIENT"]}],
        "gender": "male" if patient.sex == "M" else "female",
        "birthDate": birth_date,
        "address": [{"postalCode": patient.postcode_area}],
    }


def build_fhir_condition(patient: PatientRecord) -> dict:
    return {
        "resourceType": "Condition",
        "id": f"cond-{patient.id}",
        "meta": {
            "tag": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationValue",
                    "code": "SYNTHETIC",
                    "display": "Synthetic data",
                }
            ]
        },
        "clinicalStatus": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                    "code": "active",
                }
            ]
        },
        "code": {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10-cm",
                    "code": patient.icd10_code,
                    "display": patient.diagnosis,
                }
            ],
            "text": patient.diagnosis,
        },
        "subject": {"reference": f"Patient/{patient.id}"},
    }


def build_fhir_observation(patient: PatientRecord) -> dict:
    """Systolic blood pressure observation (deterministic from age)."""
    systolic = 110 + (patient.age % 40)
    return {
        "resourceType": "Observation",
        "id": f"obs-{patient.id}",
        "meta": {
            "tag": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationValue",
                    "code": "SYNTHETIC",
                    "display": "Synthetic data",
                }
            ]
        },
        "status": "final",
        "category": [
            {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                        "code": "vital-signs",
                    }
                ]
            }
        ],
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "8480-6",
                    "display": "Systolic blood pressure",
                }
            ]
        },
        "subject": {"reference": f"Patient/{patient.id}"},
        "valueQuantity": {
            "value": systolic,
            "unit": "mmHg",
            "system": "http://unitsofmeasure.org",
            "code": "mm[Hg]",
        },
    }


def build_fhir_bundle(patient: PatientRecord) -> list[dict]:
    return [
        build_fhir_patient(patient),
        build_fhir_condition(patient),
        build_fhir_observation(patient),
    ]
