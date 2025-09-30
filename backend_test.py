#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for RSUD dr Abdul Rivai
Tests all API endpoints for the hospital management system
"""

import requests
import json
import sys
from datetime import datetime, timedelta
from typing import Dict, Any, List

# Backend URL from frontend/.env
BACKEND_URL = "https://healtech-web.preview.emergentagent.com/api"

class HospitalAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.session = requests.Session()
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name: str, success: bool, details: str = "", response_data: Any = None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        if response_data:
            result["response_sample"] = str(response_data)[:200] + "..." if len(str(response_data)) > 200 else str(response_data)
        
        self.test_results.append(result)
        if not success:
            self.failed_tests.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {details}")
    
    def make_request(self, method: str, endpoint: str, **kwargs) -> requests.Response:
        """Make HTTP request with error handling"""
        url = f"{self.base_url}{endpoint}"
        try:
            response = self.session.request(method, url, timeout=30, **kwargs)
            return response
        except requests.exceptions.RequestException as e:
            print(f"Request failed for {endpoint}: {str(e)}")
            raise
    
    def test_health_endpoints(self):
        """Test health check and basic endpoints"""
        print("\n=== Testing Health Check & Basic APIs ===")
        
        # Test root endpoint
        try:
            response = self.make_request("GET", "/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "version" in data:
                    self.log_test("GET /api/", True, f"Status: {response.status_code}, Message: {data.get('message')}", data)
                else:
                    self.log_test("GET /api/", False, f"Missing required fields in response: {data}")
            else:
                self.log_test("GET /api/", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/", False, f"Exception: {str(e)}")
        
        # Test health check
        try:
            response = self.make_request("GET", "/health")
            if response.status_code == 200:
                data = response.json()
                if "status" in data and "database" in data:
                    self.log_test("GET /api/health", True, f"Status: {data.get('status')}, DB: {data.get('database')}", data)
                else:
                    self.log_test("GET /api/health", False, f"Missing required fields in response: {data}")
            else:
                self.log_test("GET /api/health", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/health", False, f"Exception: {str(e)}")
    
    def test_hospital_info_api(self):
        """Test hospital information API"""
        print("\n=== Testing Hospital Info API ===")
        
        try:
            response = self.make_request("GET", "/hospital-info")
            if response.status_code == 200:
                data = response.json()
                required_fields = ["name", "address", "phone", "email"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    self.log_test("GET /api/hospital-info", True, f"Hospital: {data.get('name')}", data)
                else:
                    self.log_test("GET /api/hospital-info", False, f"Missing fields: {missing_fields}")
            else:
                self.log_test("GET /api/hospital-info", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/hospital-info", False, f"Exception: {str(e)}")
    
    def test_doctors_api(self):
        """Test doctors management API"""
        print("\n=== Testing Doctors Management API ===")
        
        # Test get all doctors
        try:
            response = self.make_request("GET", "/doctors")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    doctor = data[0]
                    required_fields = ["id", "name", "specialty"]
                    missing_fields = [field for field in required_fields if field not in doctor]
                    
                    if not missing_fields:
                        self.log_test("GET /api/doctors", True, f"Found {len(data)} doctors", f"Sample: {doctor.get('name')}")
                        
                        # Store first doctor ID for further tests
                        self.test_doctor_id = doctor["id"]
                    else:
                        self.log_test("GET /api/doctors", False, f"Missing fields in doctor data: {missing_fields}")
                else:
                    self.log_test("GET /api/doctors", False, "No doctors found or invalid response format")
            else:
                self.log_test("GET /api/doctors", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/doctors", False, f"Exception: {str(e)}")
        
        # Test filter by specialty
        try:
            response = self.make_request("GET", "/doctors", params={"specialty": "Anak"})
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    pediatric_doctors = [d for d in data if "Anak" in d.get("specialty", "")]
                    if len(pediatric_doctors) > 0:
                        self.log_test("GET /api/doctors?specialty=Anak", True, f"Found {len(pediatric_doctors)} pediatric doctors")
                    else:
                        self.log_test("GET /api/doctors?specialty=Anak", True, "No pediatric doctors found (valid result)")
                else:
                    self.log_test("GET /api/doctors?specialty=Anak", False, "Invalid response format")
            else:
                self.log_test("GET /api/doctors?specialty=Anak", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/doctors?specialty=Anak", False, f"Exception: {str(e)}")
        
        # Test get specific doctor
        if hasattr(self, 'test_doctor_id'):
            try:
                response = self.make_request("GET", f"/doctors/{self.test_doctor_id}")
                if response.status_code == 200:
                    data = response.json()
                    if "id" in data and data["id"] == self.test_doctor_id:
                        self.log_test(f"GET /api/doctors/{self.test_doctor_id}", True, f"Doctor: {data.get('name')}")
                    else:
                        self.log_test(f"GET /api/doctors/{self.test_doctor_id}", False, "Doctor ID mismatch")
                else:
                    self.log_test(f"GET /api/doctors/{self.test_doctor_id}", False, f"Status: {response.status_code}")
            except Exception as e:
                self.log_test(f"GET /api/doctors/{self.test_doctor_id}", False, f"Exception: {str(e)}")
            
            # Test available slots
            try:
                test_date = "2024-01-15"
                response = self.make_request("GET", f"/doctors/{self.test_doctor_id}/available-slots", params={"date": test_date})
                if response.status_code == 200:
                    data = response.json()
                    required_fields = ["doctor_id", "date", "available_slots"]
                    missing_fields = [field for field in required_fields if field not in data]
                    
                    if not missing_fields:
                        self.log_test(f"GET /api/doctors/{self.test_doctor_id}/available-slots", True, 
                                    f"Available slots: {len(data.get('available_slots', []))}")
                    else:
                        self.log_test(f"GET /api/doctors/{self.test_doctor_id}/available-slots", False, 
                                    f"Missing fields: {missing_fields}")
                else:
                    self.log_test(f"GET /api/doctors/{self.test_doctor_id}/available-slots", False, f"Status: {response.status_code}")
            except Exception as e:
                self.log_test(f"GET /api/doctors/{self.test_doctor_id}/available-slots", False, f"Exception: {str(e)}")
    
    def test_services_api(self):
        """Test services API"""
        print("\n=== Testing Services API ===")
        
        # Test get all services
        try:
            response = self.make_request("GET", "/services")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    service = data[0]
                    required_fields = ["id", "name", "category"]
                    missing_fields = [field for field in required_fields if field not in service]
                    
                    if not missing_fields:
                        self.log_test("GET /api/services", True, f"Found {len(data)} services")
                    else:
                        self.log_test("GET /api/services", False, f"Missing fields: {missing_fields}")
                else:
                    self.log_test("GET /api/services", False, "No services found or invalid format")
            else:
                self.log_test("GET /api/services", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/services", False, f"Exception: {str(e)}")
        
        # Test grouped services
        try:
            response = self.make_request("GET", "/services/grouped")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    group = data[0]
                    if "category" in group and "items" in group:
                        self.log_test("GET /api/services/grouped", True, f"Found {len(data)} service categories")
                    else:
                        self.log_test("GET /api/services/grouped", False, "Invalid grouped services format")
                else:
                    self.log_test("GET /api/services/grouped", False, "No grouped services found")
            else:
                self.log_test("GET /api/services/grouped", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/services/grouped", False, f"Exception: {str(e)}")
    
    def test_appointments_api(self):
        """Test appointments API"""
        print("\n=== Testing Appointments API ===")
        
        # Test get appointments
        try:
            response = self.make_request("GET", "/appointments")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("GET /api/appointments", True, f"Found {len(data)} appointments")
                else:
                    self.log_test("GET /api/appointments", False, "Invalid response format")
            else:
                self.log_test("GET /api/appointments", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/appointments", False, f"Exception: {str(e)}")
        
        # Test create appointment (if we have a doctor ID)
        if hasattr(self, 'test_doctor_id'):
            try:
                appointment_data = {
                    "patient_name": "Budi Santoso",
                    "patient_phone": "081234567890",
                    "patient_email": "budi.santoso@email.com",
                    "doctor_id": self.test_doctor_id,
                    "appointment_date": "2024-02-15",
                    "time_slot": "09:00",
                    "complaint": "Pemeriksaan rutin kesehatan",
                    "payment_method": "BPJS"
                }
                
                response = self.make_request("POST", "/appointments", json=appointment_data)
                if response.status_code == 200:
                    data = response.json()
                    if "id" in data:
                        self.log_test("POST /api/appointments", True, f"Created appointment ID: {data['id']}")
                        self.test_appointment_id = data["id"]
                    else:
                        self.log_test("POST /api/appointments", False, "No appointment ID in response")
                else:
                    self.log_test("POST /api/appointments", False, f"Status: {response.status_code}, Response: {response.text}")
            except Exception as e:
                self.log_test("POST /api/appointments", False, f"Exception: {str(e)}")
            
            # Test available slots for doctor
            try:
                test_date = "2024-01-15"
                response = self.make_request("GET", f"/appointments/available-slots/{self.test_doctor_id}", 
                                           params={"appointment_date": test_date})
                if response.status_code == 200:
                    data = response.json()
                    required_fields = ["doctor_id", "date", "available_slots"]
                    missing_fields = [field for field in required_fields if field not in data]
                    
                    if not missing_fields:
                        self.log_test(f"GET /api/appointments/available-slots/{self.test_doctor_id}", True, 
                                    f"Available slots: {len(data.get('available_slots', []))}")
                    else:
                        self.log_test(f"GET /api/appointments/available-slots/{self.test_doctor_id}", False, 
                                    f"Missing fields: {missing_fields}")
                else:
                    self.log_test(f"GET /api/appointments/available-slots/{self.test_doctor_id}", False, 
                                f"Status: {response.status_code}")
            except Exception as e:
                self.log_test(f"GET /api/appointments/available-slots/{self.test_doctor_id}", False, f"Exception: {str(e)}")
    
    def test_beds_api(self):
        """Test bed management API"""
        print("\n=== Testing Bed Management API ===")
        
        # Test get all beds
        try:
            response = self.make_request("GET", "/beds")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    bed = data[0]
                    required_fields = ["id", "room_number", "room_type", "status"]
                    missing_fields = [field for field in required_fields if field not in bed]
                    
                    if not missing_fields:
                        self.log_test("GET /api/beds", True, f"Found {len(data)} beds")
                    else:
                        self.log_test("GET /api/beds", False, f"Missing fields: {missing_fields}")
                else:
                    self.log_test("GET /api/beds", False, "No beds found or invalid format")
            else:
                self.log_test("GET /api/beds", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/beds", False, f"Exception: {str(e)}")
        
        # Test bed availability summary
        try:
            response = self.make_request("GET", "/beds/availability")
            if response.status_code == 200:
                data = response.json()
                if "summary" in data and "by_room_type" in data:
                    summary = data["summary"]
                    if "total_beds" in summary and "occupancy_rate" in summary:
                        self.log_test("GET /api/beds/availability", True, 
                                    f"Total beds: {summary['total_beds']}, Occupancy: {summary['occupancy_rate']}%")
                    else:
                        self.log_test("GET /api/beds/availability", False, "Missing summary fields")
                else:
                    self.log_test("GET /api/beds/availability", False, "Missing required fields in response")
            else:
                self.log_test("GET /api/beds/availability", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/beds/availability", False, f"Exception: {str(e)}")
        
        # Test filter available beds
        try:
            response = self.make_request("GET", "/beds", params={"status": "available"})
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    available_beds = [b for b in data if b.get("status") == "available"]
                    self.log_test("GET /api/beds?status=available", True, f"Found {len(available_beds)} available beds")
                else:
                    self.log_test("GET /api/beds?status=available", False, "Invalid response format")
            else:
                self.log_test("GET /api/beds?status=available", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/beds?status=available", False, f"Exception: {str(e)}")
        
        # Test filter by room type
        try:
            response = self.make_request("GET", "/beds", params={"room_type": "VIP"})
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    vip_beds = [b for b in data if b.get("room_type") == "VIP"]
                    self.log_test("GET /api/beds?room_type=VIP", True, f"Found {len(vip_beds)} VIP beds")
                else:
                    self.log_test("GET /api/beds?room_type=VIP", False, "Invalid response format")
            else:
                self.log_test("GET /api/beds?room_type=VIP", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/beds?room_type=VIP", False, f"Exception: {str(e)}")
    
    def test_dashboard_api(self):
        """Test dashboard API"""
        print("\n=== Testing Dashboard API ===")
        
        # Test dashboard stats
        try:
            response = self.make_request("GET", "/dashboard/stats")
            if response.status_code == 200:
                data = response.json()
                required_sections = ["overview", "appointments", "beds"]
                missing_sections = [section for section in required_sections if section not in data]
                
                if not missing_sections:
                    overview = data["overview"]
                    self.log_test("GET /api/dashboard/stats", True, 
                                f"Doctors: {overview.get('total_doctors')}, Beds: {overview.get('total_beds')}")
                else:
                    self.log_test("GET /api/dashboard/stats", False, f"Missing sections: {missing_sections}")
            else:
                self.log_test("GET /api/dashboard/stats", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/dashboard/stats", False, f"Exception: {str(e)}")
        
        # Test appointment analytics
        try:
            response = self.make_request("GET", "/dashboard/appointments")
            if response.status_code == 200:
                data = response.json()
                expected_fields = ["by_status", "by_doctor", "by_payment_method"]
                missing_fields = [field for field in expected_fields if field not in data]
                
                if not missing_fields:
                    self.log_test("GET /api/dashboard/appointments", True, "Appointment analytics retrieved successfully")
                else:
                    self.log_test("GET /api/dashboard/appointments", False, f"Missing fields: {missing_fields}")
            else:
                self.log_test("GET /api/dashboard/appointments", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/dashboard/appointments", False, f"Exception: {str(e)}")
        
        # Test bed analytics
        try:
            response = self.make_request("GET", "/dashboard/beds")
            if response.status_code == 200:
                data = response.json()
                expected_fields = ["by_room_type_and_status", "by_department", "current_occupancy"]
                missing_fields = [field for field in expected_fields if field not in data]
                
                if not missing_fields:
                    occupancy = data["current_occupancy"]
                    self.log_test("GET /api/dashboard/beds", True, 
                                f"Bed analytics - Occupancy: {occupancy.get('occupancy_rate')}%")
                else:
                    self.log_test("GET /api/dashboard/beds", False, f"Missing fields: {missing_fields}")
            else:
                self.log_test("GET /api/dashboard/beds", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("GET /api/dashboard/beds", False, f"Exception: {str(e)}")
    
    def run_all_tests(self):
        """Run all API tests"""
        print(f"🏥 Starting comprehensive API testing for RSUD dr Abdul Rivai")
        print(f"Backend URL: {self.base_url}")
        print("=" * 80)
        
        # Run all test suites
        self.test_health_endpoints()
        self.test_hospital_info_api()
        self.test_doctors_api()
        self.test_services_api()
        self.test_appointments_api()
        self.test_beds_api()
        self.test_dashboard_api()
        
        # Print summary
        self.print_summary()
    
    def print_summary(self):
        """Print test summary"""
        print("\n" + "=" * 80)
        print("🏥 RSUD dr Abdul Rivai API Test Summary")
        print("=" * 80)
        
        total_tests = len(self.test_results)
        passed_tests = total_tests - len(self.failed_tests)
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {len(self.failed_tests)}")
        print(f"Success Rate: {(passed_tests/total_tests*100):.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ Failed Tests ({len(self.failed_tests)}):")
            print("-" * 50)
            for test in self.failed_tests:
                print(f"• {test['test']}: {test['details']}")
        
        print(f"\n✅ Passed Tests ({passed_tests}):")
        print("-" * 50)
        for test in self.test_results:
            if test['success']:
                print(f"• {test['test']}: {test['details']}")
        
        print("\n" + "=" * 80)
        
        # Return summary for programmatic use
        return {
            "total": total_tests,
            "passed": passed_tests,
            "failed": len(self.failed_tests),
            "success_rate": passed_tests/total_tests*100,
            "failed_tests": self.failed_tests
        }

def main():
    """Main function to run tests"""
    tester = HospitalAPITester()
    summary = tester.run_all_tests()
    
    # Exit with error code if tests failed
    if summary["failed"] > 0:
        sys.exit(1)
    else:
        print("🎉 All tests passed!")
        sys.exit(0)

if __name__ == "__main__":
    main()