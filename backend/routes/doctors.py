from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
import sys
sys.path.append('/app/backend')
from models.doctor import Doctor, DoctorCreate, DoctorUpdate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

router = APIRouter(prefix="/doctors", tags=["doctors"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Doctor])
async def get_doctors(
    specialty: Optional[str] = Query(None, description="Filter by specialty"),
    active_only: bool = Query(True, description="Show only active doctors")
):
    """Get all doctors with optional filtering"""
    filter_query = {}
    if specialty:
        filter_query["specialty"] = {"$regex": specialty, "$options": "i"}
    if active_only:
        filter_query["is_active"] = True
    
    doctors = await db.doctors.find(filter_query).to_list(1000)
    return [Doctor(**doctor) for doctor in doctors]

@router.get("/{doctor_id}", response_model=Doctor)
async def get_doctor(doctor_id: str):
    """Get doctor by ID"""
    doctor = await db.doctors.find_one({"id": doctor_id})
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return Doctor(**doctor)

@router.post("/", response_model=Doctor)
async def create_doctor(doctor_data: DoctorCreate):
    """Create new doctor (admin only)"""
    doctor = Doctor(**doctor_data.dict())
    await db.doctors.insert_one(doctor.dict())
    return doctor

@router.put("/{doctor_id}", response_model=Doctor)
async def update_doctor(doctor_id: str, doctor_update: DoctorUpdate):
    """Update doctor (admin only)"""
    # Check if doctor exists
    existing_doctor = await db.doctors.find_one({"id": doctor_id})
    if not existing_doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    # Update fields
    update_data = {k: v for k, v in doctor_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.doctors.update_one({"id": doctor_id}, {"$set": update_data})
    
    # Return updated doctor
    updated_doctor = await db.doctors.find_one({"id": doctor_id})
    return Doctor(**updated_doctor)

@router.delete("/{doctor_id}")
async def delete_doctor(doctor_id: str):
    """Delete doctor (admin only)"""
    result = await db.doctors.delete_one({"id": doctor_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return {"message": "Doctor deleted successfully"}

@router.get("/{doctor_id}/available-slots")
async def get_available_slots(doctor_id: str, date: str):
    """Get available time slots for a doctor on a specific date"""
    # Get doctor schedule
    doctor = await db.doctors.find_one({"id": doctor_id})
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    # Get existing appointments for the date
    existing_appointments = await db.appointments.find({
        "doctor_id": doctor_id,
        "appointment_date": {"$regex": date},
        "status": {"$nin": ["cancelled"]}
    }).to_list(1000)
    
    booked_slots = [apt["time_slot"] for apt in existing_appointments]
    
    # Return available slots (this is a simplified version)
    all_slots = [
        "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", 
        "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
    ]
    
    available_slots = [slot for slot in all_slots if slot not in booked_slots]
    
    return {
        "doctor_id": doctor_id,
        "date": date,
        "available_slots": available_slots,
        "booked_slots": booked_slots
    }