import requests
import json
import time

BASE_URL = "http://127.0.0.1:5001"

def test_flow():
    # 1. Register
    reg_data = {"username": "testuser", "email": "test@example.com", "password": "password123"}
    r = requests.post(f"{BASE_URL}/api/auth/register", json=reg_data)
    print("Register:", r.status_code, r.json())

    # 2. Login
    login_data = {"username": "testuser", "password": "password123"}
    r = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
    print("Login:", r.status_code)
    token = r.json().get('access_token')

    # 3. Diagnose
    headers = {"Authorization": f"Bearer {token}"}
    diag_data = {"symptoms": "I have a high fever and a severe headache", "severity": 3, "duration": 2}
    r = requests.post(f"{BASE_URL}/api/diagnosis/diagnose", json=diag_data, headers=headers)
    print("Diagnosis:", r.status_code, json.dumps(r.json(), indent=2))

if __name__ == "__main__":
    # Start the app in a separate process or just run the test if the app is already running
    # For now, I'll just assume the app is running if I start it.
    test_flow()
