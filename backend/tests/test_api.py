import pytest
from starlette.testclient import TestClient
from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert data["service"] == "SafeNet API"


def test_analyze_endpoint(client):
    payload = {
        "content": "Your electricity bill is overdue. Power cut tonight at 9pm. Call 9876543210 immediately.",
        "input_type": "text",
        "user_action_state": "not_acted"
    }
    res = client.post("/api/analyze", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["category"] == "ELECTRICITY_BILL"
    assert data["risk_level"] in ["high", "critical"]
    assert len(data["actions"]) > 0
    assert "incident_id" in data


def test_update_action_state(client):
    payload = {
        "content": "Transfer Rs 5000 to avoid SBI account suspension.",
        "input_type": "text",
        "user_action_state": "not_acted"
    }
    res = client.post("/api/analyze", json=payload)
    assert res.status_code == 200
    incident_id = res.json()["incident_id"]

    state_payload = {"user_action_state": "paid"}
    update_res = client.post(f"/api/incidents/{incident_id}/action-state", json=state_payload)
    assert update_res.status_code == 200
    data = update_res.json()
    assert data["user_action_state"] == "paid"
    assert any(act["id"] == "REPORT_1930" for act in data["actions"])


def test_stats_summary(client):
    res = client.get("/api/stats/summary")
    assert res.status_code == 200
    data = res.json()
    assert data["total_analyzed"] > 0
    assert "Fake KYC Alerts" in data["top_scam_category"]
