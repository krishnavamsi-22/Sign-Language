import requests
import json

BASE_URL = "http://localhost:5000"

def test_generate_endpoint():
    """Test /api/generate endpoint"""
    print("\n=== Testing /api/generate ===")
    
    payload = {"text": "Hello world"}
    response = requests.post(f"{BASE_URL}/api/generate", json=payload)
    
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    return response.status_code == 200

def test_translate_endpoint():
    """Test /api/translate endpoint"""
    print("\n=== Testing /api/translate ===")
    
    # Use a popular YouTube video with captions
    payload = {"url": "https://www.youtube.com/watch?v=jNQXAC9IVRw"}
    response = requests.post(f"{BASE_URL}/api/translate", json=payload)
    
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"Text: {data.get('text', '')[:100]}...")
        print(f"Gloss: {data.get('gloss', [])[:10]}")
        print(f"SiGML: {data.get('sigml', '')[:200]}...")
    else:
        print(f"Error: {response.json()}")
    
    return response.status_code == 200

def test_invalid_url():
    """Test with invalid YouTube URL"""
    print("\n=== Testing Invalid URL ===")
    
    payload = {"url": "https://invalid-url.com"}
    response = requests.post(f"{BASE_URL}/api/translate", json=payload)
    
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    return response.status_code == 400

if __name__ == "__main__":
    print("========================================")
    print("Backend API Test Suite")
    print("========================================")
    print("\nMake sure the backend is running on http://localhost:5000")
    
    try:
        results = []
        results.append(("Generate Endpoint", test_generate_endpoint()))
        results.append(("Translate Endpoint", test_translate_endpoint()))
        results.append(("Invalid URL Handling", test_invalid_url()))
        
        print("\n========================================")
        print("Test Results")
        print("========================================")
        for test_name, passed in results:
            status = "✓ PASSED" if passed else "✗ FAILED"
            print(f"{test_name}: {status}")
        
        all_passed = all(result[1] for result in results)
        print("\n" + ("All tests passed!" if all_passed else "Some tests failed."))
        
    except requests.exceptions.ConnectionError:
        print("\nERROR: Could not connect to backend. Make sure it's running on http://localhost:5000")
    except Exception as e:
        print(f"\nERROR: {str(e)}")
