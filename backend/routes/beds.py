from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
import sys
sys.path.append('/app/backend')
from models.bed import Bed, BedCreate, BedUpdate, PatientAdmit
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

router = APIRouter(prefix="/beds", tags=["beds"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Bed])
async def get_beds(
    status: Optional[str] = Query(None, description="Filter by status"),
    room_type: Optional[str] = Query(None, description="Filter by room type"),
    department: Optional[str] = Query(None, description="Filter by department")
):
    """Get all beds with optional filtering"""
    filter_query = {}
    
    if status:
        filter_query["status"] = status
    if room_type:
        filter_query["room_type"] = room_type
    if department:
        filter_query["department"] = department
    
    beds = await db.beds.find(filter_query).sort("room_number", 1).to_list(1000)
    return [Bed(**bed) for bed in beds]

@router.get("/availability")
async def get_bed_availability():
    """Get real-time bed availability summary"""
    # Aggregate bed statistics
    pipeline = [
        {
            "$group": {
                "_id": {
                    "room_type": "$room_type",
                    "status": "$status"
                },
                "count": {"$sum": 1}
            }
        }
    ]
    
    result = await db.beds.aggregate(pipeline).to_list(1000)
    
    # Process results into a more readable format
    availability = {}
    total_beds = 0
    occupied_beds = 0
    available_beds = 0
    
    for item in result:
        room_type = item["_id"]["room_type"]
        status = item["_id"]["status"]
        count = item["count"]
        
        if room_type not in availability:
            availability[room_type] = {
                "total": 0,
                "available": 0,
                "occupied": 0,
                "maintenance": 0,
                "cleaning": 0
            }
        
        availability[room_type][status] = count
        availability[room_type]["total"] += count
        
        total_beds += count
        if status == "occupied":
            occupied_beds += count
        elif status == "available":
            available_beds += count
    
    # Calculate overall occupancy rate
    occupancy_rate = (occupied_beds / total_beds * 100) if total_beds > 0 else 0
    
    return {
        "summary": {
            "total_beds": total_beds,
            "available_beds": available_beds,
            "occupied_beds": occupied_beds,
            "occupancy_rate": round(occupancy_rate, 2)
        },
        "by_room_type": availability
    }

@router.get("/{bed_id}", response_model=Bed)
async def get_bed(bed_id: str):
    """Get bed by ID"""
    bed = await db.beds.find_one({"id": bed_id})
    if not bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    return Bed(**bed)

@router.post("/", response_model=Bed)
async def create_bed(bed_data: BedCreate):
    """Create new bed (admin only)"""
    # Check if bed number in room already exists
    existing_bed = await db.beds.find_one({
        "room_number": bed_data.room_number,
        "bed_number": bed_data.bed_number
    })
    
    if existing_bed:
        raise HTTPException(
            status_code=400, 
            detail=f"Bed {bed_data.bed_number} in room {bed_data.room_number} already exists"
        )
    
    bed = Bed(**bed_data.dict())
    await db.beds.insert_one(bed.dict())
    return bed

@router.put("/{bed_id}", response_model=Bed)
async def update_bed(bed_id: str, bed_update: BedUpdate):
    """Update bed (admin only)"""
    # Check if bed exists
    existing_bed = await db.beds.find_one({"id": bed_id})
    if not existing_bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    
    # Update fields
    update_data = {k: v for k, v in bed_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.beds.update_one({"id": bed_id}, {"$set": update_data})
    
    # Return updated bed
    updated_bed = await db.beds.find_one({"id": bed_id})
    return Bed(**updated_bed)

@router.delete("/{bed_id}")
async def delete_bed(bed_id: str):
    """Delete bed (admin only)"""
    # Check if bed is occupied
    bed = await db.beds.find_one({"id": bed_id})
    if not bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    
    if bed["status"] == "occupied":
        raise HTTPException(status_code=400, detail="Cannot delete occupied bed")
    
    result = await db.beds.delete_one({"id": bed_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Bed not found")
    
    return {"message": "Bed deleted successfully"}

@router.post("/{bed_id}/admit")
async def admit_patient(bed_id: str, patient_data: PatientAdmit):
    """Admit patient to bed (admin only)"""
    # Check if bed exists and is available
    bed = await db.beds.find_one({"id": bed_id})
    if not bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    
    if bed["status"] != "available":
        raise HTTPException(status_code=400, detail="Bed is not available")
    
    # Update bed with patient information
    update_data = {
        "status": "occupied",
        "patient_name": patient_data.patient_name,
        "patient_id": patient_data.patient_id,
        "admission_date": patient_data.admission_date,
        "estimated_discharge": patient_data.estimated_discharge,
        "updated_at": datetime.utcnow()
    }
    
    await db.beds.update_one({"id": bed_id}, {"$set": update_data})
    
    return {"message": f"Patient {patient_data.patient_name} admitted to bed successfully"}

@router.post("/{bed_id}/discharge")
async def discharge_patient(bed_id: str):
    """Discharge patient from bed (admin only)"""
    # Check if bed exists and is occupied
    bed = await db.beds.find_one({"id": bed_id})
    if not bed:
        raise HTTPException(status_code=404, detail="Bed not found")
    
    if bed["status"] != "occupied":
        raise HTTPException(status_code=400, detail="Bed is not occupied")
    
    # Clear patient information and set bed as cleaning
    update_data = {
        "status": "cleaning",  # Set to cleaning first, then admin can set to available
        "patient_name": "",
        "patient_id": "",
        "admission_date": None,
        "estimated_discharge": None,
        "updated_at": datetime.utcnow()
    }
    
    await db.beds.update_one({"id": bed_id}, {"$set": update_data})
    
    return {"message": "Patient discharged successfully. Bed set to cleaning status."}

@router.get("/room/{room_number}")
async def get_beds_in_room(room_number: str):
    """Get all beds in a specific room"""
    beds = await db.beds.find({"room_number": room_number}).sort("bed_number", 1).to_list(1000)
    if not beds:
        raise HTTPException(status_code=404, detail="Room not found or has no beds")
    
    return {
        "room_number": room_number,
        "beds": [Bed(**bed) for bed in beds]
    }