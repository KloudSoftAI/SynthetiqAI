"""Statistical patient generator — LCG + Box-Muller for reproducible synthetic data."""

from collections.abc import Generator, Iterable
from datetime import UTC, datetime

from models.generation_models import PatientRecord

DIAGNOSES = [
    "hypertension",
    "T2DM",
    "COPD",
    "asthma",
    "depression",
    "anxiety",
    "osteoarthritis",
    "hypothyroidism",
    "CKD stage 3",
    "atrial fibrillation",
    "heart failure",
    "lower back pain",
    "obesity",
    "dyslipidaemia",
    "IBS",
    "GORD",
    "anaemia",
    "psoriasis",
    "migraine",
    "insomnia",
]

ICD10_CODES: dict[str, str] = {
    "hypertension": "I10",
    "T2DM": "E11.9",
    "COPD": "J44.9",
    "asthma": "J45.909",
    "depression": "F32.9",
    "anxiety": "F41.9",
    "osteoarthritis": "M19.90",
    "hypothyroidism": "E03.9",
    "CKD stage 3": "N18.3",
    "atrial fibrillation": "I48.91",
    "heart failure": "I50.9",
    "lower back pain": "M54.50",
    "obesity": "E66.9",
    "dyslipidaemia": "E78.5",
    "IBS": "K58.9",
    "GORD": "K21.9",
    "anaemia": "D64.9",
    "psoriasis": "L40.9",
    "migraine": "G43.909",
    "insomnia": "G47.00",
}

# ONS-based approximate UK ethnicity proportions (generic freeware distribution)
ETHNICITIES: list[tuple[str, float]] = [
    ("White British", 0.74),
    ("Asian / Asian British", 0.10),
    ("Black / African / Caribbean / Black British", 0.04),
    ("Mixed / Multiple ethnic groups", 0.03),
    ("Other ethnic group", 0.03),
    ("White Other", 0.06),
]

POSTCODE_AREAS = [
    "SW1A",
    "M1",
    "B1",
    "LS1",
    "EH1",
    "CF10",
    "BT1",
    "G1",
    "L1",
    "NE1",
    "NG1",
    "SO14",
    "BS1",
    "LE1",
    "S1",
    "CV1",
    "PL1",
    "OX1",
    "CB1",
    "YO1",
]

GP_CODES = [
    "G81001",
    "G81002",
    "G81003",
    "G82001",
    "G82002",
    "G83001",
    "G84001",
    "G85001",
    "G86001",
    "G87001",
    "G88001",
    "G89001",
    "G90001",
    "G91001",
    "G92001",
    "G93001",
    "G94001",
    "G95001",
    "G96001",
    "G97001",
]


def lcg(
    seed: int, a: int = 1664525, c: int = 1013904223, m: int = 2**32
) -> Generator[float, None, None]:
    """
    Linear Congruential Generator yielding deterministic floats in [0, 1).

    Same seed always produces the identical sequence — this is the foundation
    of reproducibility for SynthetiqAI Free.
    """
    state = seed & 0xFFFFFFFF
    while True:
        state = (a * state + c) % m
        yield state / m


def box_muller(u1: float, u2: float) -> tuple[float, float]:
    """Box-Muller transform to standard normal samples."""
    import math

    if u1 <= 0:
        u1 = 1e-10
    r = math.sqrt(-2.0 * math.log(u1))
    theta = 2.0 * math.pi * u2
    return r * math.cos(theta), r * math.sin(theta)


def _pick_weighted(rng: Iterable[float], items: list[str], weights: list[float]) -> str:
    r = next(rng)
    cumulative = 0.0
    for item, w in zip(items, weights, strict=True):
        cumulative += w
        if r < cumulative:
            return item
    return items[-1]


def generate_patients(count: int, seed: int) -> list[PatientRecord]:
    """
    Generate synthetic patient records using LCG + Box-Muller.

    Reproducibility guarantee: for fixed (count, seed), output is deterministic
    and identical across runs (integer LCG only; generated_at excluded).
    """
    rng = lcg(seed)
    now = datetime.now(UTC).isoformat()
    eth_names = [e[0] for e in ETHNICITIES]
    eth_weights = [e[1] for e in ETHNICITIES]

    patients: list[PatientRecord] = []
    for i in range(count):
        u1 = next(rng)
        u2 = next(rng)
        z0, _z1 = box_muller(u1, u2)
        age = max(0, min(100, round(45 + 18 * z0)))

        sex_roll = next(rng)
        sex = "M" if sex_roll < 0.49 else "F"

        diag_idx = int(next(rng) * len(DIAGNOSES)) % len(DIAGNOSES)
        diagnosis = DIAGNOSES[diag_idx]
        pc_idx = int(next(rng) * len(POSTCODE_AREAS)) % len(POSTCODE_AREAS)
        gp_idx = int(next(rng) * len(GP_CODES)) % len(GP_CODES)

        nhs_number = f"{seed % 1000:03d}-{i:04d}-{seed % 99:02d}"

        patients.append(
            PatientRecord(
                id=f"pat-{seed}-{i:04d}",
                nhs_number=nhs_number,
                age=age,
                sex=sex,
                diagnosis=diagnosis,
                icd10_code=ICD10_CODES[diagnosis],
                ethnicity=_pick_weighted(rng, eth_names, eth_weights),
                postcode_area=POSTCODE_AREAS[pc_idx],
                gp_code=GP_CODES[gp_idx],
                generated_at=now,
            )
        )
    return patients
