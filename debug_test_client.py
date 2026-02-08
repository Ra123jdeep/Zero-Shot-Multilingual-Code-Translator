try:
    from fastapi.testclient import TestClient
    from app.main import app
    print("Imported app successfully.")
    
    client = TestClient(app)
    print("Created TestClient.")
    
    response = client.get("/")
    print(f"Root endpoint response: {response.status_code} {response.json()}")
    
    print("Testing translation endpoint...")
    payload = {
        "code": "print('Hello')",
        "source_lang": "python",
        "target_lang": "java"
    }
    response = client.post("/api/v1/translate", json=payload)
    print(f"Translation response: {response.status_code}")
    if response.status_code == 200:
        print(response.json())
    else:
        print(response.text)

except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
