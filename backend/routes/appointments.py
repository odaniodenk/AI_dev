from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
import sys
sys.path.append('/app/backend')
from models.appointment import Appointment, AppointmentCreate, AppointmentUpdate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, date

router = APIRouter(prefix="/appointments", tags=["appointments"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Appointment])
async def get_appointments(
    status: Optional[str] = Query(None, description="Filter by status"),
    doctor_id: Optional[str] = Query(None, description="Filter by doctor"),
    date_from: Optional[str] = Query(None, description="Filter from date (YYYY-MM-DD)"),
    date_to: Optional[str] = Query(None, description="Filter to date (YYYY-MM-DD)")
):
    """Get appointments with optional filtering (admin only)"""
    filter_query = {}
    
    if status:
        filter_query["status"] = status
    if doctor_id:
        filter_query["doctor_id"] = doctor_id
    if date_from or date_to:
        date_filter = {}
        if date_from:
            date_filter["$gte"] = datetime.strptime(date_from, "%Y-%m-%d")
        if date_to:
            date_filter["$lte"] = datetime.strptime(date_to, "%Y-%m-%d")
        filter_query["appointment_date"] = date_filter
    
    appointments = await db.appointments.find(filter_query).sort("appointment_date", 1).to_list(1000)
    return [Appointment(**appointment) for appointment in appointments]

@router.get("/{appointment_id}", response_model=Appointment)
async def get_appointment(appointment_id: str):
    """Get appointment by ID"""
    appointment = await db.appointments.find_one({"id": appointment_id})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return Appointment(**appointment)

@router.post("/", response_model=Appointment)
async def create_appointment(appointment_data: AppointmentCreate):
    """Create new appointment (public)"""
    # Check if doctor exists
    doctor = await db.doctors.find_one({"id": appointment_data.doctor_id})
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    # Check if slot is available
    existing_appointment = await db.appointments.find_one({
        "doctor_id": appointment_data.doctor_id,
        "appointment_date": appointment_data.appointment_date,
        "time_slot": appointment_data.time_slot,
        "status": {"$nin": ["cancelled"]}
    })
    
    if existing_appointment:
        raise HTTPException(status_code=400, detail="Time slot not available")
    
    appointment = Appointment(**appointment_data.dict())
    await db.appointments.insert_one(appointment.dict())
    return appointment

@router.put("/{appointment_id}", response_model=Appointment)
async def update_appointment(appointment_id: str, appointment_update: AppointmentUpdate):
    """Update appointment (admin only)"""
    # Check if appointment exists
    existing_appointment = await db.appointments.find_one({"id": appointment_id})
    if not existing_appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Update fields
    update_data = {k: v for k, v in appointment_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.appointments.update_one({"id": appointment_id}, {"$set": update_data})
    
    # Return updated appointment
    updated_appointment = await db.appointments.find_one({"id": appointment_id})
    return Appointment(**updated_appointment)

@router.delete("/{appointment_id}")
async def cancel_appointment(appointment_id: str):
    """Cancel appointment"""
    result = await db.appointments.update_one(
        {"id": appointment_id},
        {"$set": {"status": "cancelled", "updated_at": datetime.utcnow()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    return {"message": "Appointment cancelled successfully"}

@router.get("/available-slots/{doctor_id}")
async def get_available_slots_for_doctor(doctor_id: str, appointment_date: str):
    """Get available time slots for a doctor on a specific date"""
    # Validate date format
    try:
        date_obj = datetime.strptime(appointment_date, "%Y-%m-%d")
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD")
    
    # Check if doctor exists
    doctor = await db.doctors.find_one({"id": doctor_id})
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    # Get existing appointments for the date
    start_date = date_obj
    end_date = date_obj.replace(hour=23, minute=59, second=59)
    
    existing_appointments = await db.appointments.find({
        "doctor_id": doctor_id,
        "appointment_date": {"$gte": start_date, "$lte": end_date},
        "status": {"$nin": ["cancelled"]}
    }).to_list(1000)
    
    booked_slots = [apt["time_slot"] for apt in existing_appointments]
    
    # Get doctor's schedule for the day
    day_name = date_obj.strftime("%A")  # Get day name in English
    # Map to Indonesian day names
    day_mapping = {
        "Monday": "Senin",
        "Tuesday": "Selasa", 
        "Wednesday": "Rabu",
        "Thursday": "Kamis",
        "Friday": "Jumat",
        "Saturday": "Sabtu",
        "Sunday": "Minggu"
    }
    
    indonesian_day = day_mapping.get(day_name)
    doctor_schedule = None
    
    for schedule in doctor.get("schedule", []):
        if schedule["day"] == indonesian_day:
            doctor_schedule = schedule
            break
    
    if not doctor_schedule:
        return {
            "doctor_id": doctor_id,
            "date": appointment_date,
            "available_slots": [],
            "message": "Doctor not available on this day"
        }
    
    # Generate time slots based on doctor's schedule
    all_slots = [
        "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", 
        "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
    ]
    
    available_slots = [slot for slot in all_slots if slot not in booked_slots]
    
    return {
        "doctor_id": doctor_id,
        "doctor_name": doctor["name"],
        "date": appointment_date,
        "schedule": doctor_schedule,
        "available_slots": available_slots,
        "booked_slots": booked_slots
    }