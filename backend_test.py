#!/usr/bin/env python3
"""
Backend API Testing for Zurich Fitness Lead Generation
Tests the Lead Generation API (POST /api/leads) functionality
"""

import requests
import json
import sys
from datetime import datetime
import uuid

# Get backend URL from frontend .env file
BACKEND_URL = "https://gym-bengaluru.preview.emergentagent.com/api"

def test_lead_generation_api():
    """Test the Lead Generation API (POST /api/leads)"""
    print("=" * 60)
    print("TESTING LEAD GENERATION API")
    print("=" * 60)
    
    # Test 1: Valid lead creation with all fields
    print("\n1. Testing valid lead creation with all fields...")
    valid_lead_data = {
        "name": "Sarah Johnson",
        "phone": "+41 79 123 4567",
        "email": "sarah.johnson@email.com",
        "goal": "Weight loss and muscle toning"
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/leads", json=valid_lead_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            # Verify response structure
            required_fields = ['id', 'name', 'phone', 'email', 'goal', 'created_at', 'status']
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"❌ FAILED: Missing fields in response: {missing_fields}")
                return False
            
            # Verify data integrity
            if (data['name'] == valid_lead_data['name'] and 
                data['phone'] == valid_lead_data['phone'] and
                data['email'] == valid_lead_data['email'] and
                data['goal'] == valid_lead_data['goal'] and
                data['status'] == 'new'):
                print("✅ PASSED: Valid lead created successfully with all fields")
            else:
                print("❌ FAILED: Response data doesn't match input data")
                return False
        else:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Request error - {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ FAILED: Invalid JSON response - {e}")
        return False
    
    # Test 2: Valid lead creation without email (optional field)
    print("\n2. Testing valid lead creation without email...")
    lead_no_email = {
        "name": "Marcus Weber",
        "phone": "+41 78 987 6543",
        "goal": "Strength training and fitness improvement"
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/leads", json=lead_no_email, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            if (data['name'] == lead_no_email['name'] and 
                data['phone'] == lead_no_email['phone'] and
                data['goal'] == lead_no_email['goal'] and
                data['email'] is None):
                print("✅ PASSED: Lead created successfully without email")
            else:
                print("❌ FAILED: Response data doesn't match input data")
                return False
        else:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Request error - {e}")
        return False
    
    # Test 3: Invalid data - missing required fields
    print("\n3. Testing invalid data - missing required fields...")
    invalid_lead_data = {
        "name": "Test User"
        # Missing phone and goal
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/leads", json=invalid_lead_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ PASSED: Correctly rejected invalid data with 422")
        else:
            print(f"❌ FAILED: Expected 422 for validation error, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Request error - {e}")
        return False
    
    # Test 4: Empty request body
    print("\n4. Testing empty request body...")
    try:
        response = requests.post(f"{BACKEND_URL}/leads", json={}, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ PASSED: Correctly rejected empty data with 422")
        else:
            print(f"❌ FAILED: Expected 422 for validation error, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Request error - {e}")
        return False
    
    # Test 5: Test with Swiss phone number formats
    print("\n5. Testing Swiss phone number formats...")
    swiss_lead = {
        "name": "Anna Müller",
        "phone": "079 123 45 67",  # Swiss format without country code
        "email": "anna.mueller@gmail.com",
        "goal": "Personal training for marathon preparation"
    }
    
    try:
        response = requests.post(f"{BACKEND_URL}/leads", json=swiss_lead, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print("✅ PASSED: Swiss phone format accepted")
        else:
            print(f"❌ FAILED: Swiss phone format rejected with {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Request error - {e}")
        return False
    
    return True

def test_api_connectivity():
    """Test basic API connectivity"""
    print("=" * 60)
    print("TESTING API CONNECTIVITY")
    print("=" * 60)
    
    try:
        response = requests.get(f"{BACKEND_URL}/", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            print("✅ PASSED: API is accessible")
            return True
        else:
            print(f"❌ FAILED: API returned {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Cannot connect to API - {e}")
        return False

def main():
    """Run all backend tests"""
    print("ZURICH FITNESS BACKEND API TESTING")
    print(f"Testing against: {BACKEND_URL}")
    print(f"Test started at: {datetime.now()}")
    
    # Test API connectivity first
    connectivity_passed = test_api_connectivity()
    if not connectivity_passed:
        print("\n❌ CRITICAL: API connectivity failed. Cannot proceed with lead generation tests.")
        return False
    
    # Test Lead Generation API
    lead_api_passed = test_lead_generation_api()
    
    print("\n" + "=" * 60)
    print("FINAL TEST RESULTS")
    print("=" * 60)
    
    if connectivity_passed and lead_api_passed:
        print("✅ ALL TESTS PASSED: Lead Generation API is working correctly")
        return True
    else:
        print("❌ SOME TESTS FAILED: Lead Generation API has issues")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)