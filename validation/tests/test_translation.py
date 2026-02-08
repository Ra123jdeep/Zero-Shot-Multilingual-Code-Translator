import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Zero-Shot Multilingual Code Translator API"}

def test_translation_endpoint():
    # Mocking the translation service might be better for unit tests, 
    # but for this end-to-end test we'll use the real model (slow but verifies integration)
    
    payload = {
        "code": "print('Hello World')",
        "source_lang": "python",
        "target_lang": "java"
    }
    
    # Note: Running this might be slow due to model loading
    response = client.post("/api/v1/translate", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    assert "translated_code" in data
    assert data["source_lang"] == "python"
    assert data["target_lang"] == "java"
    print(f"Translated Code: {data['translated_code']}")
