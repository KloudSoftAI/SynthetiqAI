import os

import pytest
from fastapi.testclient import TestClient

os.environ.setdefault("SYNTHETIQ_JWT_SECRET", "test-secret-key-for-jwt-signing-32c")

from main import app  # noqa: E402

client = TestClient(app)


@pytest.fixture
def token():
    r = client.post("/api/auth/login", json={"username": "demo", "password": "demo"})
    return r.json()["access_token"]


def test_generate_five(token):
    r = client.post(
        "/api/generate",
        json={"count": 5, "seed": 42},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert r.status_code == 200
    data = r.json()
    assert len(data["patients"]) == 5
    assert data["patients"][0]["icd10_code"]
    assert data["patients"][0]["gp_code"]


def test_generate_limit_exceeded(token):
    r = client.post(
        "/api/generate",
        json={"count": 51, "seed": 42},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert r.status_code == 422


def test_generate_no_auth():
    r = client.post("/api/generate", json={"count": 5, "seed": 42})
    assert r.status_code == 401


def test_same_seed_identical(token):
    h = {"Authorization": f"Bearer {token}"}
    r1 = client.post("/api/generate", json={"count": 3, "seed": 42}, headers=h)
    r2 = client.post("/api/generate", json={"count": 3, "seed": 42}, headers=h)
    p1 = [
        {k: v for k, v in pt.items() if k != "generated_at"}
        for pt in r1.json()["patients"]
    ]
    p2 = [
        {k: v for k, v in pt.items() if k != "generated_at"}
        for pt in r2.json()["patients"]
    ]
    assert p1 == p2


def test_sample_returns_five():
    r = client.get("/api/generate/sample")
    assert r.status_code == 200
    data = r.json()
    assert data["count"] == 5
    assert len(data["patients"]) == 5


def test_fhir_export_includes_condition_and_observation(token):
    r = client.post(
        "/api/export/fhir",
        json={"count": 2, "seed": 42},
        headers={"Authorization": f"Bearer {token}"},
    )
    assert r.status_code == 200
    resources = r.json()["resources"]
    assert len(resources) == 6
    types = {res["resourceType"] for res in resources}
    assert types == {"Patient", "Condition", "Observation"}
